import React, { useState } from 'react';
import { Tiger } from '../types/intelligence';
import { ReserveMapCanvas } from './ReserveMapCanvas';
import { CameraStation } from '../types/intelligence';
import { Cat, ChevronRight, Filter, ShieldAlert, Eye, Compass, Activity } from 'lucide-react';

interface TigerDatabaseProps {
  tigers: Tiger[];
  stations: CameraStation[];
  onSelectTigerProfile: (tigerId: string) => void;
}

export const TigerDatabase: React.FC<TigerDatabaseProps> = ({
  tigers,
  stations,
  onSelectTigerProfile
}) => {
  const [hoveredTigerId, setHoveredTigerId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  const filteredTigers = tigers.filter((t) => {
    if (filterStatus === 'ALL') return true;
    return t.status === filterStatus;
  });

  return (
    <div className="h-full w-full flex flex-col p-4 sm:p-6 bg-[#0B0D0A] font-mono-tech select-none overflow-y-auto space-y-6">
      {/* Header & Filter Control Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#30382C] pb-4 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#7C9A72] uppercase font-bold">
            <Cat className="w-4 h-4 text-[#C7A85A]" />
            <span>REGISTERED INDIVIDUAL CATALOGUE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#E7E3D4] font-tech uppercase tracking-wide">
            BIOMETRIC TIGER DATABASE (47 INDIVIDUALS)
          </h2>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-2 text-xs">
          <Filter className="w-3.5 h-3.5 text-[#C7A85A]" />
          <span className="text-[#7C9A72]">STATUS:</span>
          {['ALL', 'ACTIVE', 'ALERT', 'MONITORING', 'UNOBSERVED'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1 border transition-colors cursor-pointer text-[11px] ${
                filterStatus === st
                  ? 'border-[#C7A85A] bg-[#161B14] text-[#C7A85A] font-bold'
                  : 'border-[#30382C] bg-[#0B0D0A] text-[#7C9A72] hover:border-[#7C9A72]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Split View: Living Catalogue Grid on Left vs Live Hover Radar Preview on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Catalogue Cards */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredTigers.map((t) => {
            const isHovered = hoveredTigerId === t.id;

            return (
              <div
                key={t.id}
                onMouseEnter={() => setHoveredTigerId(t.id)}
                onMouseLeave={() => setHoveredTigerId(null)}
                onClick={() => onSelectTigerProfile(t.id)}
                className={`border p-4 bg-[#0E120C] flex flex-col justify-between cursor-pointer transition-all duration-200 bracket-corners group ${
                  isHovered
                    ? 'border-[#C7A85A] shadow-[0_0_20px_rgba(199,168,90,0.25)] bg-[#161B14]'
                    : 'border-[#30382C] hover:border-[#7C9A72]'
                }`}
              >
                <div className="space-y-3">
                  {/* ID & Status */}
                  <div className="flex justify-between items-start border-b border-[#30382C] pb-2">
                    <div>
                      <div className="text-xl font-bold font-tech text-[#E7E3D4] group-hover:text-[#C7A85A]">
                        {t.id}
                      </div>
                      <div className="text-[11px] text-[#7C9A72] font-semibold">{t.knownAs}</div>
                    </div>

                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold border ${
                        t.status === 'ACTIVE'
                          ? 'border-[#7C9A72] bg-[#162114] text-[#7C9A72]'
                          : t.status === 'ALERT'
                          ? 'border-[#B74B3C] bg-[#231210] text-[#B74B3C] animate-pulse'
                          : 'border-[#C7A85A] bg-[#282110] text-[#C7A85A]'
                      }`}
                    >
                      ● {t.status}
                    </span>
                  </div>

                  {/* Tiger Cover Image */}
                  <div className="relative">
                    <img
                      src={t.coverImage}
                      alt={t.id}
                      className="w-full h-36 object-cover border border-[#30382C]"
                    />
                    <div className="absolute bottom-2 left-2 bg-[#0B0D0A]/90 px-2 py-0.5 border border-[#30382C] text-[10px] text-[#C7A85A]">
                      {t.sex} | EST. AGE {t.estimatedAge}
                    </div>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-[#7C9A72] pt-1">
                    <div>
                      FIRST SEEN: <strong className="text-[#E7E3D4]">{t.firstSeen}</strong>
                    </div>
                    <div>
                      LAST SEEN: <strong className="text-[#E7E3D4]">{t.lastSeen}</strong>
                    </div>
                    <div>
                      CAPTURES: <strong className="text-[#C7A85A]">{t.capturesCount}</strong>
                    </div>
                    <div>
                      STATIONS: <strong className="text-[#E7E3D4]">{t.stationsCount}</strong>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#30382C] mt-3 flex justify-between items-center text-[11px]">
                  <span className="text-[#7C9A72]">RANGE: <strong className="text-[#C7A85A]">{t.rangeKm2} km²</strong></span>
                  <span className="text-[#C7A85A] group-hover:translate-x-1 transition-transform flex items-center gap-1 font-bold">
                    <span>DOSSIER</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Interactive Radar Map Preview reacting to Tiger hover (User prompt requirement) */}
        <div className="lg:col-span-5 border border-[#30382C] bg-[#0E120C] p-4 bracket-corners flex flex-col justify-between min-h-[450px]">
          <div className="space-y-2">
            <div className="flex items-center justify-between border-b border-[#30382C] pb-2 text-xs font-tech font-bold uppercase">
              <span className="text-[#C7A85A] flex items-center gap-2">
                <Compass className="w-4 h-4" />
                <span>SPATIAL RANGE HOVER PREVIEW</span>
              </span>
              <span className="text-[#7C9A72]">
                {hoveredTigerId ? `TARGET: ${hoveredTigerId}` : 'HOVER TIGER TO ISOLATE'}
              </span>
            </div>

            <div className="h-80 w-full">
              <ReserveMapCanvas
                stations={stations}
                tigers={tigers}
                selectedTigerId={hoveredTigerId}
              />
            </div>
          </div>

          <div className="p-3 border-t border-[#30382C] text-xs text-[#7C9A72] flex justify-between">
            <span>ISOLATED CONVEX HULL MATRIX</span>
            <span className="text-[#C7A85A]">REAL-TIME HOVER TELEMETRY</span>
          </div>
        </div>
      </div>
    </div>
  );
};
