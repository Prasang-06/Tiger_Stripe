import * as tf from '@tensorflow/tfjs';
import * as cocoSsd from '@tensorflow-models/coco-ssd';

/**
 * Load the coco-ssd model (singleton) and return it.
 */
let modelPromise: Promise<cocoSsd.ObjectDetection> | null = null;
function loadModel(): Promise<cocoSsd.ObjectDetection> {
  if (!modelPromise) {
    modelPromise = cocoSsd.load();
  }
  return modelPromise;
}

/**
 * Crop the flank region from a detection box. For simplicity we take the lower half
 * of the bounding box, which usually contains the tiger's side stripes.
 */
function cropFlank(img: HTMLImageElement, box: number[]): HTMLCanvasElement {
  const [x, y, width, heightFull] = box;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2d context not available');
  const height = heightFull / 2; // lower half
  canvas.width = width;
  canvas.height = height;
  ctx.drawImage(
    img,
    x,
    y + heightFull / 2,
    width,
    height,
    0,
    0,
    width,
    height,
  );
  return canvas;
}

/**
 * Generate a simple descriptor for a canvas by resizing to 32x32 grayscale and
 * flattening the pixel intensities. The result is a Float32Array that can be used
 * for cosine similarity.
 */
function generateDescriptor(canvas: HTMLCanvasElement): Float32Array {
  const size = 32;
  const tmp = document.createElement('canvas');
  const ctx = tmp.getContext('2d');
  if (!ctx) throw new Error('Canvas 2d context not available');
  tmp.width = size;
  tmp.height = size;
  ctx.drawImage(canvas, 0, 0, size, size);
  const imgData = ctx.getImageData(0, 0, size, size).data;
  const descriptor = new Float32Array(size * size);
  for (let i = 0, j = 0; i < imgData.length; i += 4, j++) {
    // convert to luminance
    const r = imgData[i];
    const g = imgData[i + 1];
    const b = imgData[i + 2];
    descriptor[j] = 0.299 * r + 0.587 * g + 0.114 * b;
  }
  // Normalise to unit length for cosine similarity
  const norm = Math.hypot(...descriptor);
  if (norm > 0) {
    for (let i = 0; i < descriptor.length; i++) descriptor[i] /= norm;
  }
  return descriptor;
}

/**
 * Identify a tiger in an image file. Returns a descriptor (Float32Array) and the
 * detection confidence. If no tiger is found, throws an error.
 */
export async function identifyTiger(file: File): Promise<{ descriptor: Float32Array; confidence: number }> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = dataUrl;
  });

  const model = await loadModel();
  const predictions = await model.detect(img);

  // Find the first prediction that looks like a tiger. coco-ssd knows "cat" but not "tiger";
  // we treat any 'cat' with high confidence as a tiger for now.
  const tigerPred = predictions.find(p => p.class === 'cat' && p.score > 0.6);
  if (!tigerPred) throw new Error('No tiger detected in image');

  const canvas = cropFlank(img, tigerPred.bbox);
  const descriptor = generateDescriptor(canvas);
  return { descriptor, confidence: tigerPred.score };
}
