import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layers,
  Filter,
  Eye,
  Crop,
  Zap,
  Binary,
  Database,
  UserCheck,
  Cat,
  Compass,
  AlertTriangle,
  ArrowRight,
  HardDrive,
  Clock,
  CheckCircle2,
  Maximize2
} from 'lucide-react';
import { generateCameraTrapSVG } from '../utils/imageGenerators';

export type PipelineStage =
  | 'RAW_DATA'
  | 'INGEST'
  | 'BLANK_FILTER'
  | 'ANIMAL_DETECTION'
  | 'FLANK_ISOLATION'
  | 'STRIPE_EXTRACTION'
  | 'EMBEDDING'
  | 'DATABASE_MATCH'
  | 'HUMAN_REVIEW'
  | 'INDIVIDUAL'
  | 'GIS'
  | 'ALERT_ENGINE';

export const LiveProcessingPipeline: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState<PipelineStage>('BLANK_FILTER');
  const [isSimulatingStream, setIsSimulatingStream] = useState(true);

  const stages: { id: PipelineStage; label: string; icon: any; status: string }[] = [
    { id: 'RAW_DATA', label: 'RAW DATA', icon: Layers, status: 'INGESTING' },
    { id: 'INGEST', label: 'INGEST', icon: HardDrive, status: 'PARSING' },
    { id: 'BLANK_FILTER', label: 'BLANK FILTER', icon: Filter, status: 'ACTIVE' },
    { id: 'ANIMAL_DETECTION', label: 'ANIMAL DETECTION', icon: Eye, status: 'DETECTING' },
    { id: 'FLANK_ISOLATION', label: 'FLANK ISOLATION', icon: Crop, status: 'SEGMENTING' },
    { id: 'STRIPE_EXTRACTION', label: 'STRIPE EXTRACTION', icon: Zap, status: 'EXTRACTING' },
    { id: 'EMBEDDING', label: 'EMBEDDING', icon: Binary, status: 'VECTORIZING' },
    { id: 'DATABASE_MATCH', label: 'DATABASE MATCH', icon: Database, status: 'SEARCHING' },
    { id: 'HUMAN_REVIEW', label: 'HUMAN REVIEW', icon: UserCheck, status: 'TRIAGING' },
    { id: 'INDIVIDUAL', label: 'INDIVIDUAL', icon: Cat, status: 'MATCHED' },
    { id: 'GIS', label: 'GIS', icon: Compass, status: 'MAPPING' },
    { id: 'ALERT_ENGINE', label: 'ALERT ENGINE', icon: AlertTriangle, status: 'MONITORING' }
  ];

  return (
    <div className="h-full w-full flex flex-col p-4 sm:p-6 bg-[#0B0D0A] font-mono-tech select-none overflow-y-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#30382C] pb-4 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#7C9A72] uppercase">
            <span className="w-2 h-2 rounded-full bg-[#7C9A72] animate-pulse" />
            <span>NEURAL DATA FLOW ARCHITECTURE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#E7E3D4] font-tech uppercase tracking-wide">
            LIVE PROCESSING PIPELINE
          </h2>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="px-3 py-1.5 bg-[#161B14] border border-[#30382C] text-[#C7A85A]">
            THROUGHPUT: <strong className="text-[#E7E3D4]">142.8 MB/S</strong>
          </div>
          <div className="px-3 py-1.5 bg-[#161B14] border border-[#30382C] text-[#7C9A72]">
            LATENCY: <strong className="text-[#E7E3D4]">18.4 MS</strong>
          </div>
        </div>
      </div>

      {/* Horizontal Interactive Pipeline Nodes */}
      <div className="w-full border border-[#30382C] bg-[#0E120C] p-4 overflow-x-auto bracket-corners">
        <div className="flex items-center min-w-max space-x-2">
          {stages.map((st, i) => {
            const Icon = st.icon;
            const isSelected = selectedStage === st.id;

            return (
              <React.Fragment key={st.id}>
                <button
                  onClick={() => setSelectedStage(st.id)}
                  className={`px-3 py-2.5 border flex flex-col items-center gap-1.5 transition-all cursor-pointer min-w-[110px] ${
                    isSelected
                      ? 'border-[#C7A85A] bg-[#161B14] text-[#C7A85A] shadow-[0_0_15px_rgba(199,168,90,0.2)]'
                      : 'border-[#30382C] bg-[#0B0D0A] text-[#7C9A72] hover:border-[#7C9A72] hover:text-[#E7E3D4]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-[#C7A85A]' : 'text-[#7C9A72]'}`} />
                  <span className="text-[11px] font-tech font-bold tracking-wider">{st.label}</span>
                  <span className="text-[9px] text-[#30382C] uppercase">{st.status}</span>
                </button>

                {i < stages.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-[#30382C] shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Interactive Stage Inspector Panel */}
      <div className="flex-1 w-full border border-[#30382C] bg-[#0E120C] p-6 bracket-corners space-y-6">
        {selectedStage === 'BLANK_FILTER' && (
          <div className="space-y-8">
            {/* Top Metrics Display (User Prompt Exact Formatting) */}
            <div className="space-y-4">
              <div className="flex justify-between items-end border-b border-[#30382C] pb-2">
                <div>
                  <div className="text-xs text-[#7C9A72] uppercase">STAGE 03 // BLANK FILTER</div>
                  <div className="text-2xl font-bold font-tech text-[#C7A85A]">2,841,932 FRAMES</div>
                </div>
                <div className="text-xs text-[#7C9A72]">FILTER ALGORITHM: RESNET-50 NOISE SUPPRESSOR</div>
              </div>

              {/* Retained Progress Bar */}
              <div className="space-y-2">
                <div className="h-6 w-full bg-[#161B14] border border-[#30382C] relative overflow-hidden flex">
                  <div className="h-full bg-[#7C9A72] w-[67.7%]" />
                  <div className="h-full bg-[#B74B3C] w-[32.3%]" />
                </div>

                <div className="grid grid-cols-3 gap-4 text-xs font-mono">
                  <div className="p-3 border border-[#7C9A72] bg-[#162114]">
                    <div className="text-[#7C9A72] text-[10px] uppercase">RETAINED FRAMES</div>
                    <div className="text-lg font-bold text-[#E7E3D4]">1,924,018</div>
                  </div>
                  <div className="p-3 border border-[#B74B3C] bg-[#231210]">
                    <div className="text-[#B74B3C] text-[10px] uppercase">BLANK / EMPTY</div>
                    <div className="text-lg font-bold text-[#E7E3D4]">917,914</div>
                  </div>
                  <div className="p-3 border border-[#30382C] bg-[#121610]">
                    <div className="text-[#7C9A72] text-[10px] uppercase">QUARANTINED</div>
                    <div className="text-lg font-bold text-[#E7E3D4]">917,914</div>
                  </div>
                </div>
              </div>

              {/* Space & Time Savings Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-4 border border-[#30382C] bg-[#0B0D0A] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <HardDrive className="w-5 h-5 text-[#C7A85A]" />
                    <div>
                      <div className="text-[10px] text-[#7C9A72] uppercase">SPACE RECOVERED</div>
                      <div className="text-xl font-bold font-tech text-[#C7A85A]">184.7 GB</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-[#7C9A72]">CLOUDSAVE ACTIVE</span>
                </div>

                <div className="p-4 border border-[#30382C] bg-[#0B0D0A] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-[#7C9A72]" />
                    <div>
                      <div className="text-[10px] text-[#7C9A72] uppercase">PROCESSING TIME SAVED</div>
                      <div className="text-xl font-bold font-tech text-[#7C9A72]">02:14:37</div>
                    </div>
                  </div>
                  <span className="text-[10px] text-[#7C9A72]">ANALYSTS FREE</span>
                </div>
              </div>
            </div>

            {/* Split Screen Physical Frame Stream Moving Left -> Right (User Prompt exact requirement) */}
            <div className="space-y-3 pt-4 border-t border-[#30382C]">
              <div className="flex justify-between items-center text-xs font-tech font-bold text-[#C7A85A] uppercase">
                <span>LIVE FILTER STREAM TRANSLATION (BEFORE → AFTER)</span>
                <span className="text-[#7C9A72]">FRAMES TRANSITIONING LEFT → RIGHT</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                {/* BEFORE Panel (Dark empty vegetation frames) */}
                <div className="border border-[#30382C] bg-[#0A0D08] p-4 space-y-2">
                  <div className="text-xs text-[#B74B3C] font-bold uppercase flex justify-between">
                    <span>BEFORE (RAW UNFILTERED INGEST)</span>
                    <span>DISCARDING BLANKS</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <img
                      src={generateCameraTrapSVG('T-NONE', 'blank')}
                      alt="Blank Frame 1"
                      className="w-full h-28 object-cover border border-[#30382C] opacity-70"
                    />
                    <img
                      src={generateCameraTrapSVG('T-NONE', 'blank')}
                      alt="Blank Frame 2"
                      className="w-full h-28 object-cover border border-[#30382C] opacity-70"
                    />
                  </div>
                </div>

                {/* AFTER Panel (Retained tiger frames) */}
                <div className="border border-[#7C9A72] bg-[#0E160C] p-4 space-y-2">
                  <div className="text-xs text-[#7C9A72] font-bold uppercase flex justify-between">
                    <span>AFTER (RETAINED TIGER SUBJECTS)</span>
                    <span>99.4% PRECISION</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <img
                      src={generateCameraTrapSVG('T-017', 'tiger')}
                      alt="Tiger Frame 1"
                      className="w-full h-28 object-cover border border-[#7C9A72]"
                    />
                    <img
                      src={generateCameraTrapSVG('T-023', 'tiger')}
                      alt="Tiger Frame 2"
                      className="w-full h-28 object-cover border border-[#7C9A72]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedStage === 'STRIPE_EXTRACTION' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-[#30382C] pb-2">
              <div>
                <div className="text-xs text-[#7C9A72] uppercase">STAGE 06 // STRIPE EXTRACTION</div>
                <div className="text-xl font-bold font-tech text-[#C7A85A]">BIOMETRIC FLANK SEGMENTATION</div>
              </div>
              <div className="text-xs text-[#7C9A72]">BINARIZATION CONTRAST: 99.8%</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="border border-[#30382C] p-4 bg-[#0A0D08] space-y-3">
                <div className="text-xs text-[#C7A85A] font-bold uppercase">EXTRACTED LEFT FLANK HULL</div>
                <img
                  src={generateCameraTrapSVG('T-017', 'flank', 'LEFT FLANK')}
                  alt="Stripe Flank"
                  className="w-full h-56 object-cover border border-[#30382C]"
                />
              </div>

              <div className="space-y-4">
                <div className="text-xs text-[#7C9A72] uppercase font-bold">16-DIMENSIONAL FEATURE VECTOR</div>
                <div className="p-4 border border-[#30382C] bg-[#121610] space-y-2">
                  <div className="text-xs font-mono text-[#C7A85A]">
                    [0.94, 0.88, 0.12, 0.76, 0.99, 0.45, 0.82, 0.91, 0.14, 0.67, 0.89, 0.95, 0.33, 0.78, 0.84, 0.91]
                  </div>
                  <div className="grid grid-cols-16 gap-1 h-12 pt-2">
                    {[0.94, 0.88, 0.12, 0.76, 0.99, 0.45, 0.82, 0.91, 0.14, 0.67, 0.89, 0.95, 0.33, 0.78, 0.84, 0.91].map(
                      (v, idx) => (
                        <div key={idx} className="h-full bg-[#161B14] border border-[#30382C] relative flex items-end">
                          <div className="w-full bg-[#C7A85A]" style={{ height: `${v * 100}%` }} />
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {selectedStage !== 'BLANK_FILTER' && selectedStage !== 'STRIPE_EXTRACTION' && (
          <div className="py-12 text-center space-y-4">
            <div className="text-xs text-[#7C9A72] uppercase tracking-wider">// STAGE TELEMETRY INSPECTOR</div>
            <h3 className="text-2xl font-bold font-tech text-[#C7A85A] uppercase">{selectedStage}</h3>
            <p className="text-xs text-[#7C9A72] max-w-lg mx-auto">
              Stage operational. Ingestion pipeline actively executing neural transformations for camera trap frames across 184 stations.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
