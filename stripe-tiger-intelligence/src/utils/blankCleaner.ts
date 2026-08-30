// src/utils/blankCleaner.ts
// Utility to identify and quarantine blank images based on pixel variance.
// Usage: npm run clean-blank -- --src <source_dir> [--quarantine <dest_dir>] [--threshold <number>]

import * as fs from 'fs';
import * as path from 'path';
import sharp from 'sharp';
import { performance } from 'perf_hooks';

// Default configuration
// Resolve __dirname for ES modules
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Default quarantine folder (relative to project root)
const DEFAULT_QUARANTINE = path.resolve(process.cwd(), 'quarantine');
const DEFAULT_THRESHOLD = 0.001; // variance threshold for considering an image "blank"

interface Stats {
  processed: number;
  removed: number;
  spaceSavedBytes: number;
  startTime: number;
  endTime: number;
  files: Array<{ original: string; quarantined?: string; size: number; variance: number }>;
}

async function ensureDir(dir: string) {
  await fs.promises.mkdir(dir, { recursive: true });
}

function parseArgs() {
  const args = process.argv.slice(2);
  const options: { src?: string; quarantine?: string; threshold?: number } = {};
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--src' && i + 1 < args.length) {
      options.src = path.resolve(args[++i]);
    } else if (arg === '--quarantine' && i + 1 < args.length) {
      options.quarantine = path.resolve(args[++i]);
    } else if (arg === '--threshold' && i + 1 < args.length) {
      options.threshold = parseFloat(args[++i]);
    }
  }
  if (!options.src) {
    console.error('Error: --src <directory> is required');
    process.exit(1);
  }
  return {
    src: options.src,
    quarantine: options.quarantine ?? DEFAULT_QUARANTINE,
    threshold: options.threshold ?? DEFAULT_THRESHOLD,
  };
}

// Compute variance of pixel intensities (0‑255 grayscale)
async function computeVariance(buffer: Buffer): Promise<number> {
  const { data, info } = await sharp(buffer)
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const pixelCount = info.width * info.height;
  let sum = 0;
  for (let i = 0; i < data.length; i++) sum += data[i];
  const mean = sum / pixelCount;
  let varianceSum = 0;
  for (let i = 0; i < data.length; i++) {
    const diff = data[i] - mean;
    varianceSum += diff * diff;
  }
  return varianceSum / pixelCount;
}

async function processFile(filePath: string, quarantineDir: string, threshold: number, stats: Stats) {
  const stat = await fs.promises.stat(filePath);
  if (!stat.isFile()) return;
  const ext = path.extname(filePath).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff'].includes(ext)) return;

  const buffer = await fs.promises.readFile(filePath);
  const variance = await computeVariance(buffer);
  const record: any = { original: filePath, size: stat.size, variance };

  if (variance < threshold) {
    const rel = path.relative(process.cwd(), filePath);
    const dest = path.join(quarantineDir, rel);
    await ensureDir(path.dirname(dest));
    await fs.promises.rename(filePath, dest);
    record.quarantined = dest;
    stats.removed += 1;
    stats.spaceSavedBytes += stat.size;
  }

  stats.processed += 1;
  stats.files.push(record);
}

async function walkDir(dir: string, callback: (file: string) => Promise<void>) {
  const entries = await fs.promises.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await walkDir(full, callback);
    } else {
      await callback(full);
    }
  }
}

/**
 * Run the blank‑image cleaner.
 * Returns a Stats object summarising the operation.
 */
export async function runBlankCleaner(options: { src: string; quarantine?: string; threshold?: number }): Promise<Stats> {
  const src = options.src;
  const quarantine = options.quarantine ?? DEFAULT_QUARANTINE;
  const threshold = options.threshold ?? DEFAULT_THRESHOLD;

  await ensureDir(quarantine);
  const stats: Stats = {
    processed: 0,
    removed: 0,
    spaceSavedBytes: 0,
    startTime: performance.now(),
    endTime: 0,
    files: [],
  };

  await walkDir(src, async (file) => {
    try {
      await processFile(file, quarantine, threshold, stats);
    } catch (e) {
      console.warn(`Failed to process ${file}: ${e}`);
    }
  });

  stats.endTime = performance.now();
  return stats;
}

async function main() {
  const { src, quarantine, threshold } = parseArgs();
  const stats = await runBlankCleaner({ src, quarantine, threshold });
  const durationSec = (stats.endTime - stats.startTime) / 1000;
  const savedGb = (stats.spaceSavedBytes / (1024 ** 3)).toFixed(2);

  console.log('Blank filtering complete.');
  console.log(`Processed: ${stats.processed} frames`);
  console.log(`Removed (quarantined): ${stats.removed} frames`);
  console.log(`Space saved: ${savedGb} GB`);
  console.log(`Processing time: ${durationSec.toFixed(2)} seconds`);

  const reportPath = path.join(quarantine, 'blank-cleaner-report.json');
  await fs.promises.writeFile(reportPath, JSON.stringify(stats, null, 2), 'utf8');
  console.log(`Detailed report written to ${reportPath}`);
}

if (require.main === module) {
  main().catch((err) => {
    console.error('Fatal error:', err);
    process.exit(1);
  });
}
