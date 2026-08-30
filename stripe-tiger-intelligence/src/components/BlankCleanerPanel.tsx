import React, { useState } from 'react';

// Helper: compute grayscale variance for an Image element using Canvas
async function computeVarianceFromImage(img: HTMLImageElement): Promise<number> {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return Infinity;
  // Limit size for performance – keep aspect ratio, max 200x200
  const maxDim = 200;
  const width = img.naturalWidth;
  const height = img.naturalHeight;
  if (width > height) {
    canvas.width = maxDim;
    canvas.height = Math.round((height / width) * maxDim);
  } else {
    canvas.height = maxDim;
    canvas.width = Math.round((width / height) * maxDim);
  }
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;
  const pixelCount = canvas.width * canvas.height;
  let sum = 0;
  for (let i = 0; i < data.length; i += 4) {
    // Convert to grayscale (luminosity method)
    const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    sum += gray;
  }
  const mean = sum / pixelCount;
  let varianceSum = 0;
  for (let i = 0; i < data.length; i += 4) {
    const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    const diff = gray - mean;
    varianceSum += diff * diff;
  }
  return varianceSum / pixelCount;
}

export const BlankCleanerPanel: React.FC = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [threshold, setThreshold] = useState<number>(0.5); // variance (0‑255²)
  const [results, setResults] = useState<Array<{ name: string; variance: number; isBlank: boolean }>>([]);
  const [processing, setProcessing] = useState(false);

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const processFiles = async () => {
    setProcessing(true);
    const newResults: typeof results = [];
    for (const file of files) {
      // Load as image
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
      const variance = await computeVarianceFromImage(img);
      const isBlank = variance < threshold;
      newResults.push({ name: file.name, variance: Number(variance.toFixed(2)), isBlank });
    }
    setResults(newResults);
    setProcessing(false);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 space-y-4">
      <h2 className="text-2xl font-bold text-[#C7A85A]">Blank Image Cleaner</h2>
      <p className="text-[#E7E3D4] max-w-lg text-center">
        Upload raw camera‑trap images below. The tool will compute pixel‑variance client‑side and flag blank frames.
      </p>
      <input type="file" accept="image/*" multiple onChange={handleFilesChange} className="border border-[#30382C] bg-[#0A0D08] p-2 text-[#E7E3D4]" />
      <div className="flex items-center space-x-2 mt-2">
        <label className="text-[#C7A85A]">Variance threshold:</label>
        <input type="number" value={threshold} min={0} step={0.1} onChange={e => setThreshold(parseFloat(e.target.value) || 0)} className="w-20 bg-[#0A0D08] border border-[#30382C] text-[#E7E3D4] p-1" />
      </div>
      <button onClick={processFiles} disabled={files.length === 0 || processing} className="mt-2 px-4 py-2 bg-[#161B14] text-[#C7A85A] border border-[#C7A85A] hover:bg-[#1A1E1A] transition-colors">
        {processing ? 'Processing…' : 'Run Cleaner'}
      </button>
      {results.length > 0 && (
        <table className="mt-4 w-full text-[#E7E3D4] border-collapse">
          <thead>
            <tr className="border-b border-[#30382C]">
              <th className="px-2 py-1 text-left">File</th>
              <th className="px-2 py-1 text-left">Variance</th>
              <th className="px-2 py-1 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {results.map(r => (
              <tr key={r.name} className={r.isBlank ? 'bg-[#2A1A1A]' : ''}>
                <td className="px-2 py-1">{r.name}</td>
                <td className="px-2 py-1">{r.variance}</td>
                <td className="px-2 py-1 text-[#C7A85A]">{r.isBlank ? 'Blank' : 'Keep'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
