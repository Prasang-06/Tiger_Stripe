import React, { useState } from 'react';
import { Tiger, CameraStation } from '../types/intelligence';
import { ReserveMapCanvas } from './ReserveMapCanvas';
import { generateCameraTrapSVG } from '../utils/imageGenerators';
import { ShieldCheck, Calendar, MapPin, Activity, Zap, Play, ArrowLeft, Eye, Award } from 'lucide-react';
import { motion } from 'framer-motion';

interface TigerProfileViewProps {
  tigerId: string;
  tigers: Tiger[];
  stations: CameraStation[];
  onBack: () => void;
}

export const TigerProfileView: React.FC<TigerProfileViewProps> = ({
  tigerId,
  tigers,
  stations,
  onBack
}) => {
  const tiger = tigers.find((t) => t.id === tigerId) || tigers[0];
  const [activeYear, setActiveYear] = useState<'ALL' | '2024' | '2025' | '2026'>('ALL');
  const [isPlayingTimeline, setIsPlayingTimeline] = useState(false);

  const handlePlayTimeline = () => {
    setIsPlayingTimeline(true);
    const years: ('2024' | '2025' | '2026')[] = ['2024', '2025', '2026'];
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < years.length) {
        setActiveYear(years[idx]);
        idx++;
      } else {
        clearInterval(interval);
        setIsPlayingTimeline(false);
      }
    }, 1200);
  };

  return (
    <div className="h-full w-full flex flex-col p-4 sm:p-6 bg-[#0B0D0A] font-mono-tech select-none overflow-y-auto space-y-6">
      {/* Top Navigation & Profile Header (User ASCII exact match) */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#30382C] pb-4 gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 border border-[#30382C] bg-[#161B14] text-[#C7A85A] hover:bg-[#C7A85A] hover:text-[#0B0D0A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2 text-xs text-[#7C9A72] uppercase font-bold">
              <span>INDIVIDUAL DOSSIER // {tiger.id}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#E7E3D4] font-tech uppercase tracking-wide">
              TIGER {tiger.id}
            </h2>
          </div>
        </div>

        {/* Top Header Metrics Pill (User prompt requirement) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <div className="px-3 py-1.5 border border-[#30382C] bg-[#0E120C]">
            <div className="text-[9px] text-[#7C9A72] uppercase">KNOWN AS</div>
            <div className="font-bold text-[#C7A85A] font-tech">{tiger.knownAs}</div>
          </div>
          <div className="px-3 py-1.5 border border-[#30382C] bg-[#0E120C]">
            <div className="text-[9px] text-[#7C9A72] uppercase">IDENTIFICATION</div>
            <div className="font-bold text-[#7C9A72] font-mono">{tiger.confidence}%</div>
          </div>
          <div className="px-3 py-1.5 border border-[#30382C] bg-[#0E120C]">
            <div className="text-[9px] text-[#7C9A72] uppercase">FIRST RECORDED</div>
            <div className="font-bold text-[#E7E3D4] font-mono">{tiger.firstSeen}</div>
          </div>
          <div className="px-3 py-1.5 border border-[#30382C] bg-[#0E120C]">
            <div className="text-[9px] text-[#7C9A72] uppercase">STATUS</div>
            <div className="font-bold text-[#7C9A72] font-tech flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C9A72] animate-pulse" />
              {tiger.status}
            </div>
          </div>
        </div>
      </div>

      {/* Main Split Grid: 1. Identity, 2. Movement, 3. Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: SECTION 1: IDENTITY */}
        <div className="lg:col-span-6 space-y-6">
          <div className="border border-[#30382C] bg-[#0E120C] p-4 bracket-corners space-y-4">
            <div className="flex justify-between items-center border-b border-[#30382C] pb-2">
              <div className="text-xs text-[#C7A85A] font-tech font-bold uppercase flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                <span>BIOMETRIC IDENTITY SIGNATURE</span>
              </div>
              <span className="text-[10px] text-[#7C9A72]">FLANK MESH V4.2</span>
            </div>

            {/* Flank Visualizations Grid */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="border border-[#30382C] p-2 bg-[#0A0D08] space-y-1">
                <div className="text-[10px] text-[#C7A85A]">LEFT FLANK</div>
                <img
                  src={generateCameraTrapSVG(tiger.id, 'flank', 'LEFT FLANK')}
                  alt="Left Flank"
                  className="w-full h-28 object-cover border border-[#30382C]"
                />
              </div>

              <div className="border border-[#30382C] p-2 bg-[#0A0D08] space-y-1">
                <div className="text-[10px] text-[#C7A85A]">RIGHT FLANK</div>
                <img
                  src={generateCameraTrapSVG(tiger.id, 'flank', 'RIGHT FLANK')}
                  alt="Right Flank"
                  className="w-full h-28 object-cover border border-[#30382C]"
                />
              </div>
            </div>

            {/* ASCII Stripe Barcode Signature */}
            <div className="p-3 border border-[#30382C] bg-[#121610] space-y-1">
              <div className="text-[10px] text-[#7C9A72] uppercase">STRIPE SIGNATURE BARCODE</div>
              <div className="text-xl font-mono text-[#C7A85A] tracking-widest font-bold">
                {tiger.stripeSignature} {tiger.stripeSignature}
              </div>
            </div>

            {/* Historical Ingestion Images Gallery */}
            <div className="space-y-2 pt-2 border-t border-[#30382C]">
              <div className="text-xs text-[#7C9A72] uppercase font-bold">HISTORICAL CAPTURE GALLERY</div>
              <div className="grid grid-cols-3 gap-2">
                {tiger.historicalImages.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`Historical ${i}`}
                    className="w-full h-20 object-cover border border-[#30382C] hover:border-[#C7A85A] transition-colors cursor-pointer"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: SECTION 2: MOVEMENT & SECTION 3: STATISTICS */}
        <div className="lg:col-span-6 space-y-6">
          {/* SECTION 2: MOVEMENT (Multi-Year Animated Map Timeline) */}
          <div className="border border-[#30382C] bg-[#0E120C] p-4 bracket-corners space-y-4">
            <div className="flex justify-between items-center border-b border-[#30382C] pb-2">
              <div className="text-xs text-[#7C9A72] font-tech font-bold uppercase flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#C7A85A]" />
                <span>SPATIAL MOVEMENT HISTORY TIMELINE</span>
              </div>

              <button
                onClick={handlePlayTimeline}
                disabled={isPlayingTimeline}
                className="px-2.5 py-1 bg-[#161B14] border border-[#C7A85A] text-[#C7A85A] text-[10px] font-tech font-bold uppercase flex items-center gap-1 hover:bg-[#C7A85A] hover:text-[#0B0D0A] transition-colors cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>PLAY TIMELINE</span>
              </button>
            </div>

            {/* Year Timeline Track Schematic (User ASCII match) */}
            <div className="space-y-2 text-xs font-mono">
              <div className="flex items-center gap-4">
                <span className={`w-12 font-bold ${activeYear === '2024' ? 'text-[#C7A85A]' : 'text-[#7C9A72]'}`}>
                  2024
                </span>
                <div className="flex-1 flex items-center justify-between border-b border-dashed border-[#30382C] relative py-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C7A85A]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C7A85A]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C7A85A]" />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className={`w-12 font-bold ${activeYear === '2025' ? 'text-[#C7A85A]' : 'text-[#7C9A72]'}`}>
                  2025
                </span>
                <div className="flex-1 flex items-center justify-between border-b border-dashed border-[#30382C] relative py-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7C9A72]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7C9A72]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7C9A72]" />
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className={`w-12 font-bold ${activeYear === '2026' ? 'text-[#C7A85A]' : 'text-[#7C9A72]'}`}>
                  2026
                </span>
                <div className="flex-1 flex items-center justify-between border-b border-dashed border-[#30382C] relative py-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B74B3C]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B74B3C]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B74B3C]" />
                </div>
              </div>
            </div>

            {/* Embedded Map Canvas */}
            <div className="h-64 w-full border border-[#30382C]">
              <ReserveMapCanvas
                stations={stations}
                tigers={tigers}
                selectedTigerId={tiger.id}
              />
            </div>
          </div>

          {/* SECTION 3: STATISTICS (User ASCII exact match) */}
          <div className="border border-[#30382C] bg-[#0E120C] p-4 bracket-corners space-y-3">
            <div className="text-xs text-[#C7A85A] font-tech font-bold uppercase border-b border-[#30382C] pb-2">
              BIOLOGICAL &amp; SPATIAL METRICS
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono">
              <div className="p-3 border border-[#30382C] bg-[#121610]">
                <div className="text-[10px] text-[#7C9A72]">TOTAL CAPTURES</div>
                <div className="text-xl font-bold font-tech text-[#C7A85A]">{tiger.capturesCount}</div>
              </div>

              <div className="p-3 border border-[#30382C] bg-[#121610]">
                <div className="text-[10px] text-[#7C9A72]">UNIQUE STATIONS</div>
                <div className="text-xl font-bold font-tech text-[#E7E3D4]">{tiger.stationsCount}</div>
              </div>

              <div className="p-3 border border-[#30382C] bg-[#121610]">
                <div className="text-[10px] text-[#7C9A72]">CORE RANGE</div>
                <div className="text-xl font-bold font-tech text-[#7C9A72]">{tiger.rangeKm2} km²</div>
              </div>

              <div className="p-3 border border-[#30382C] bg-[#121610]">
                <div className="text-[10px] text-[#7C9A72]">BUFFER RANGE</div>
                <div className="text-xl font-bold font-tech text-[#E7E3D4]">{tiger.bufferRangeKm2} km²</div>
              </div>

              <div className="p-3 border border-[#30382C] bg-[#121610] col-span-2 sm:col-span-2">
                <div className="text-[10px] text-[#7C9A72]">CENTROID COORDINATES</div>
                <div className="text-sm font-bold text-[#C7A85A]">
                  {tiger.centroid.lat}° N &nbsp; {tiger.centroid.lng}° E
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
