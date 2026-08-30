import React from 'react';
import { ReserveMapCanvas } from './ReserveMapCanvas';
import { Tiger, CameraStation, IntelligenceAlert } from '../types/intelligence';
import { Activity, ArrowRight, ShieldCheck, Database, Server, Zap, ChevronRight, Eye } from 'lucide-react';

interface OverviewDeckProps {
  tigers: Tiger[];
  stations: CameraStation[];
  alerts: IntelligenceAlert[];
  onSelectTiger: (tigerId: string) => void;
  onNavigateTab: (tab: any) => void;
  onStationSelect: (station: CameraStation) => void;
}

export const OverviewDeck: React.FC<OverviewDeckProps> = ({
  tigers,
  stations,
  alerts,
  onSelectTiger,
  onNavigateTab,
  onStationSelect
}) => {
  return (
    <div className="h-full w-full flex flex-col p-4 space-y-4 overflow-y-auto bg-[#0B0D0A] font-mono-tech select-none">
      {/* Top Main Section: Tactical Reserve Map */}
      <div className="h-[55%] min-h-[360px] w-full flex flex-col space-y-2">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2 text-xs font-tech font-bold uppercase text-[#E7E3D4]">
            <Activity className="w-4 h-4 text-[#C7A85A]" />
            <span>RESERVE SPATIAL TELEMETRY MATRIX</span>
          </div>
          <button
            onClick={() => onNavigateTab('territory')}
            className="text-xs text-[#C7A85A] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>FULLSCREEN GIS</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex-1 w-full">
          <ReserveMapCanvas
            stations={stations}
            tigers={tigers}
            onSelectTiger={onSelectTiger}
            onStationSelect={onStationSelect}
          />
        </div>
      </div>

      {/* Bottom Grid: Recent Identifications & System Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
        {/* Left Column: Recent Identifications (User ASCII match) */}
        <div className="lg:col-span-6 border border-[#30382C] bg-[#0E120C] p-4 flex flex-col justify-between bracket-corners">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-[#30382C] pb-2">
              <div className="flex items-center gap-2 text-xs font-tech font-bold text-[#C7A85A] uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>RECENT IDENTIFICATIONS</span>
              </div>
              <button
                onClick={() => onNavigateTab('individuals')}
                className="text-[11px] text-[#7C9A72] hover:text-[#C7A85A] flex items-center gap-1 cursor-pointer"
              >
                <span>VIEW ALL (47)</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            {/* Identifications Table */}
            <div className="space-y-2">
              {tigers.slice(0, 4).map((tiger) => (
                <div
                  key={tiger.id}
                  onClick={() => onSelectTiger(tiger.id)}
                  className="p-2.5 border border-[#1C2319] bg-[#121610] hover:border-[#C7A85A] hover:bg-[#161B14] transition-all flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-tech font-bold text-sm text-[#E7E3D4] group-hover:text-[#C7A85A]">
                      {tiger.id}
                    </span>
                    <span className="text-xs text-[#7C9A72] hidden sm:inline">{tiger.knownAs}</span>
                  </div>

                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-[#30382C] text-[10px] hidden md:inline">
                      {tiger.rangeKm2} km²
                    </span>

                    <span
                      className={`px-2 py-0.5 font-bold font-mono text-[11px] ${
                        tiger.confidence > 95
                          ? 'bg-[#1D281B] text-[#7C9A72] border border-[#30382C]'
                          : 'bg-[#282110] text-[#C7A85A] border border-[#C7A85A]'
                      }`}
                    >
                      {tiger.confidence}% CONF
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#30382C] flex items-center justify-between text-[11px] text-[#7C9A72]">
            <span>LAST INGESTION: 04:17:32 UTC</span>
            <span className="text-[#C7A85A]">4 NEW MATCHES TODAY</span>
          </div>
        </div>

        {/* Right Column: System Pipeline Telemetry Progress Bars (User ASCII match) */}
        <div className="lg:col-span-6 border border-[#30382C] bg-[#0E120C] p-4 flex flex-col justify-between bracket-corners">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#30382C] pb-2">
              <div className="flex items-center gap-2 text-xs font-tech font-bold text-[#7C9A72] uppercase">
                <Server className="w-4 h-4 text-[#7C9A72]" />
                <span>SYSTEM PROCESSING PIPELINE</span>
              </div>
              <button
                onClick={() => onNavigateTab('pipeline')}
                className="text-[11px] text-[#C7A85A] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <span>INSPECT PIPELINE</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Progress Bars Breakdown */}
            <div className="space-y-3 text-xs">
              {/* Ingest */}
              <div className="space-y-1">
                <div className="flex justify-between text-[#E7E3D4]">
                  <span>INGEST ENGINE</span>
                  <span className="font-mono text-[#7C9A72]">██████████ 100%</span>
                </div>
                <div className="h-1.5 w-full bg-[#161B14] border border-[#30382C]">
                  <div className="h-full bg-[#7C9A72] w-full" />
                </div>
              </div>

              {/* Blank Filter */}
              <div className="space-y-1">
                <div className="flex justify-between text-[#E7E3D4]">
                  <span>BLANK FILTER (917K QUARANTINED)</span>
                  <span className="font-mono text-[#7C9A72]">██████████ 100%</span>
                </div>
                <div className="h-1.5 w-full bg-[#161B14] border border-[#30382C]">
                  <div className="h-full bg-[#7C9A72] w-full" />
                </div>
              </div>

              {/* Tiger Detection */}
              <div className="space-y-1">
                <div className="flex justify-between text-[#E7E3D4]">
                  <span>VISION DETECTION (4,827 SUBJECTS)</span>
                  <span className="font-mono text-[#7C9A72]">██████████ 100%</span>
                </div>
                <div className="h-1.5 w-full bg-[#161B14] border border-[#30382C]">
                  <div className="h-full bg-[#7C9A72] w-full" />
                </div>
              </div>

              {/* Stripe Match */}
              <div className="space-y-1">
                <div className="flex justify-between text-[#E7E3D4]">
                  <span>STRIPE EMBEDDING MATCH</span>
                  <span className="font-mono text-[#C7A85A]">███████░░░ 87%</span>
                </div>
                <div className="h-1.5 w-full bg-[#161B14] border border-[#30382C]">
                  <div className="h-full bg-[#C7A85A] w-[87%]" />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[#30382C] flex items-center justify-between text-[11px]">
            <span className="text-[#7C9A72]">STORAGE RECOVERED: <strong className="text-[#C7A85A]">184.7 GB</strong></span>
            <span className="text-[#7C9A72]">TIME SAVED: <strong className="text-[#E7E3D4]">02:14:37</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
};
