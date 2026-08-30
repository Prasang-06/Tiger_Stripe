import React, { useState } from 'react';
import { Tiger } from '../types/intelligence';
import { generateCameraTrapSVG } from '../utils/imageGenerators';
import { ShieldCheck, Zap, ArrowRight, Eye, CheckCircle2, Search, Sliders } from 'lucide-react';

interface ForensicIdentificationLabProps {
  tigers: Tiger[];
  selectedTigerId: string;
  onSelectTiger: (tigerId: string) => void;
}

export const ForensicIdentificationLab: React.FC<ForensicIdentificationLabProps> = ({
  tigers,
  selectedTigerId,
  onSelectTiger
}) => {
  const currentTiger = tigers.find((t) => t.id === selectedTigerId) || tigers[0];

  const analysisSteps = [
    { label: 'ORIGINAL IMAGE', status: 'INGESTED' },
    { label: 'TIGER DETECTION', status: 'CONFIRMED' },
    { label: 'FLANK SEGMENTATION', status: 'ISOLATED' },
    { label: 'STRIPE EXTRACTION', status: 'EXTRACTED' },
    { label: 'FEATURE VECTOR', status: '16-DIM' },
    { label: 'DATABASE SEARCH', status: 'MATCHED' }
  ];

  const candidateMatches = [
    { tigerId: currentTiger.id, score: currentTiger.confidence, width: '98.7%' },
    { tigerId: 'T-023', score: 71.21, width: '71.2%' },
    { tigerId: 'T-031', score: 42.17, width: '42.1%' }
  ];

  return (
    <div className="h-full w-full flex flex-col p-4 sm:p-6 bg-[#0B0D0A] font-mono-tech select-none overflow-y-auto space-y-6">
      {/* Header Selector Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#30382C] pb-4 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#C7A85A] uppercase font-bold">
            <Zap className="w-4 h-4" />
            <span>FORENSIC STRIPE IDENTIFICATION MATRIX</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#E7E3D4] font-tech uppercase tracking-wide">
            SUBJECT IDENTIFICATION: {currentTiger.id}
          </h2>
        </div>

        {/* Quick Tiger Selector */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#7C9A72]">SELECT TARGET:</span>
          <div className="flex items-center gap-1.5">
            {tigers.map((t) => (
              <button
                key={t.id}
                onClick={() => onSelectTiger(t.id)}
                className={`px-3 py-1 border transition-colors cursor-pointer ${
                  t.id === currentTiger.id
                    ? 'border-[#C7A85A] bg-[#161B14] text-[#C7A85A] font-bold'
                    : 'border-[#30382C] bg-[#0B0D0A] text-[#7C9A72] hover:border-[#7C9A72]'
                }`}
              >
                {t.id}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Forensic Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Large Tiger Camera Capture with Overlay Text (User ASCII match) */}
        <div className="lg:col-span-7 border border-[#30382C] bg-[#0E120C] p-4 relative bracket-corners space-y-4">
          <div className="relative">
            <img
              src={currentTiger.coverImage}
              alt="Forensic Frame"
              className="w-full h-80 sm:h-96 object-cover border border-[#30382C]"
            />

            {/* Tactical Screen Transform Overlays */}
            <div className="absolute top-4 left-4 bg-[#0B0D0A]/90 border border-[#C7A85A] p-3 text-xs space-y-1 bracket-corners backdrop-blur max-w-xs">
              <div className="text-[10px] text-[#7C9A72] uppercase tracking-wider">SUBJECT DETECTED</div>
              <div className="text-2xl font-bold font-tech text-[#E7E3D4]">{currentTiger.id}</div>
              <div className="text-sm font-bold text-[#C7A85A]">CONFIDENCE {currentTiger.confidence}%</div>

              <div className="pt-2 border-t border-[#30382C] space-y-1 text-[11px]">
                <div className="text-[#7C9A72]">STRIPE SIGNATURE</div>
                <div className="text-[#C7A85A] tracking-tighter font-mono font-bold">
                  {currentTiger.stripeSignature}
                </div>
              </div>

              <div className="pt-1 flex items-center justify-between text-[10px]">
                <span className="text-[#7C9A72]">
                  LEFT FLANK: <strong className="text-[#E7E3D4]">EXTRACTED</strong>
                </span>
                <span className="text-[#7C9A72]">
                  RIGHT FLANK: <strong className="text-[#E7E3D4]">EXTRACTED</strong>
                </span>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center text-xs text-[#7C9A72]">
            <span>STATION C-041 (21.1738°N 77.9481°E)</span>
            <span className="text-[#C7A85A]">TIMESTAMP: 18 AUG 2026 04:17:32</span>
          </div>
        </div>

        {/* Right Column: Stripe Analysis Pipeline & Candidate Matches (User ASCII match) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Analysis Pipeline Checklist */}
          <div className="border border-[#30382C] bg-[#0E120C] p-4 bracket-corners space-y-3">
            <div className="text-xs text-[#C7A85A] font-tech font-bold uppercase tracking-wider border-b border-[#30382C] pb-2">
              FORENSIC STRIPE ANALYSIS PIPELINE
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              {analysisSteps.map((step, idx) => (
                <div key={idx} className="p-2 border border-[#30382C] bg-[#121610] flex justify-between items-center">
                  <span className="text-[#E7E3D4] font-semibold text-[11px]">{step.label}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#7C9A72]" />
                </div>
              ))}
            </div>
          </div>

          {/* Top Matches Ranking Chart */}
          <div className="border border-[#30382C] bg-[#0E120C] p-4 bracket-corners space-y-4">
            <div className="flex justify-between items-center border-b border-[#30382C] pb-2">
              <div className="text-xs text-[#7C9A72] font-tech font-bold uppercase">
                DATABASE MATCH CANDIDATES
              </div>
              <div className="text-[10px] text-[#C7A85A]">COSINE SIMILARITY SCORE</div>
            </div>

            <div className="space-y-3 text-xs font-mono">
              {candidateMatches.map((cand) => (
                <div key={cand.tigerId} className="space-y-1">
                  <div className="flex justify-between text-[#E7E3D4]">
                    <span className="font-bold font-tech">{cand.tigerId}</span>
                    <span className={cand.tigerId === currentTiger.id ? 'text-[#C7A85A]' : 'text-[#7C9A72]'}>
                      {cand.score}%
                    </span>
                  </div>

                  <div className="h-4 w-full bg-[#161B14] border border-[#30382C] relative overflow-hidden">
                    <div
                      className={`h-full ${
                        cand.tigerId === currentTiger.id ? 'bg-[#C7A85A]' : 'bg-[#7C9A72]'
                      }`}
                      style={{ width: cand.width }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 border-t border-[#30382C] text-[11px] text-[#7C9A72] flex justify-between">
              <span>MATCH VERDICT: <strong className="text-[#7C9A72]">HIGH CONFIDENCE</strong></span>
              <span className="text-[#C7A85A]">DATABASE ID RESOLVED</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
