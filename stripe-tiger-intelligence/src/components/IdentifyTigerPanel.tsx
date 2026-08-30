import React, { useState } from 'react';
import { identifyTiger } from '../utils/stripeIdentifier';
import { matchDescriptor } from '../utils/matcher';
import { db } from '../utils/db';
// Using built‑in crypto random UUID instead of external uuid package
import { computeOccupancies } from '../utils/occupancy';
import { analyzeRun } from '../utils/alerting';

export const IdentifyTigerPanel: React.FC = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [results, setResults] = useState<
    Array<{ fileName: string; confidence: number; matchStatus: string; tigerId?: string; score?: number }>
  >([]);
  const [processing, setProcessing] = useState(false);
  const [threshold, setThreshold] = useState<number>(0.85); // auto-match threshold

  const handleFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const processFiles = async () => {
    setProcessing(true);
    const newResults: typeof results = [];
    for (const file of files) {
      try {
        const { descriptor, confidence } = await identifyTiger(file);
        const match = await matchDescriptor(descriptor);
        // Persist capture
        const captureId = crypto.randomUUID();
        await db.captures.add({
          id: captureId,
          imagePath: file.name,
          stationId: 'UNKNOWN',
          timestamp: new Date().toISOString(),
          latitude: 0,
          longitude: 0,
          individualId: match.tigerId,
          confidence: match.confidence,
          matchStatus: match.status,
        });
        newResults.push({
          fileName: file.name,
          confidence,
          matchStatus: match.status,
          tigerId: match.tigerId,
          score: match.confidence,
        });
      } catch (err) {
        newResults.push({ fileName: file.name, confidence: 0, matchStatus: 'error' });
      }
    }
    setResults(newResults);
    setProcessing(false);
    await computeOccupancies();
    await analyzeRun();
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-8 space-y-4">
      <h2 className="text-2xl font-bold text-[#C7A85A]">Tiger Identification</h2>
      <p className="text-[#E7E3D4] max-w-lg text-center">
        Upload camera‑trap images containing tigers. The system will detect the animal, extract the stripe pattern, and match it against the catalogue.
      </p>
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleFilesChange}
        className="border border-[#30382C] bg-[#0A0D08] p-2 text-[#E7E3D4]"
      />
      <div className="flex items-center space-x-2 mt-2">
        <label className="text-[#C7A85A]">Auto‑match confidence ≥</label>
        <input
          type="number"
          min={0}
          max={1}
          step={0.05}
          value={threshold}
          onChange={e => setThreshold(parseFloat(e.target.value) || 0)}
          className="w-20 bg-[#0A0D08] border border-[#30382C] text-[#E7E3D4] p-1"
        />
      </div>
      <button
        onClick={processFiles}
        disabled={files.length === 0 || processing}
        className="mt-2 px-4 py-2 bg-[#161B14] text-[#C7A85A] border border-[#C7A85A] hover:bg-[#1A1E1A] transition-colors"
      >
        {processing ? 'Processing…' : 'Run Identification'}
      </button>
      {results.length > 0 && (
        <table className="mt-4 w-full text-[#E7E3D4] border-collapse">
          <thead>
            <tr className="border-b border-[#30382C]">
              <th className="px-2 py-1 text-left">File</th>
              <th className="px-2 py-1 text-left">Detection Conf.</th>
              <th className="px-2 py-1 text-left">Match Status</th>
              <th className="px-2 py-1 text-left">Tiger ID</th>
              <th className="px-2 py-1 text-left">Match Score</th>
            </tr>
          </thead>
          <tbody>
            {results.map(r => (
              <tr key={r.fileName} className={r.matchStatus === 'error' ? 'bg-[#2A1A1A]' : ''}>
                <td className="px-2 py-1">{r.fileName}</td>
                <td className="px-2 py-1">{r.confidence?.toFixed(2) || '—'}</td>
                <td className="px-2 py-1 text-[#C7A85A]">{r.matchStatus}</td>
                <td className="px-2 py-1">{r.tigerId || '—'}</td>
                <td className="px-2 py-1">{r.score !== undefined ? `${r.score}%` : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
