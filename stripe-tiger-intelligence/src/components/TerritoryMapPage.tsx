import React, { useState } from 'react';
import { CameraStation, Tiger } from '../types/intelligence';
import { ReserveMapCanvas } from './ReserveMapCanvas';
import { Compass, Radio, Layers, Sliders, Play, X, Zap } from 'lucide-react';

interface TerritoryMapPageProps {
  stations: CameraStation[];
  tigers: Tiger[];
}

export const TerritoryMapPage: React.FC<TerritoryMapPageProps> = ({ stations, tigers }) => {
  const [compareMode, setCompareMode] = useState(false);
  const [selectedStation, setSelectedStation] = useState<CameraStation | null>(null);
  const [compareIds, setCompareIds] = useState<[string, string]>(['T-017', 'T-023']);

  return (
    <div className="h-full w-full flex flex-col p-4 sm:p-6 bg-[#0B0D0A] font-mono-tech select-none overflow-y-auto space-y-4">
      {/* Top Controls Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#30382C] pb-4 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#7C9A72] uppercase font-bold">
            <Compass className="w-4 h-4 text-[#C7A85A]" />
            <span>FULL-SCREEN TOPOGRAPHIC GIS MONITORING</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#E7E3D4] font-tech uppercase tracking-wide">
            TERRITORY &amp; SPATIAL OVERLAP MATRIX
          </h2>
        </div>

        {/* Territory Compare Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCompareMode(!compareMode)}
            className={`px-4 py-2 border text-xs font-tech font-bold uppercase transition-colors cursor-pointer flex items-center gap-2 ${
              compareMode
                ? 'border-[#C7A85A] bg-[#C7A85A] text-[#0B0D0A]'
                : 'border-[#30382C] bg-[#161B14] text-[#C7A85A] hover:border-[#C7A85A]'
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>{compareMode ? 'EXIT OVERLAP COMPARISON' : 'COMPARE TERRITORIAL OVERLAP'}</span>
          </button>
        </div>
      </div>

      {/* Compare Banner Readout when active (User prompt requirement 9) */}
      {compareMode && (
        <div className="border border-[#C7A85A] bg-[#161B14] p-4 bracket-corners space-y-3">
          <div className="flex justify-between items-center text-xs font-tech font-bold text-[#C7A85A] uppercase border-b border-[#30382C] pb-2">
            <span>TERRITORIAL OVERLAP ANALYSIS: {compareIds[0]} vs {compareIds[1]}</span>
            <span className="text-[#7C9A72]">DYNAMIC SPATIAL COLLISION ENGINE</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
            <div className="p-2.5 border border-[#30382C] bg-[#0B0D0A]">
              <div className="text-[10px] text-[#7C9A72]">{compareIds[0]} RANGE</div>
              <div className="text-lg font-bold font-tech text-[#C7A85A]">42.8 km²</div>
            </div>

            <div className="p-2.5 border border-[#30382C] bg-[#0B0D0A]">
              <div className="text-[10px] text-[#7C9A72]">{compareIds[1]} RANGE</div>
              <div className="text-lg font-bold font-tech text-[#7C9A72]">37.4 km²</div>
            </div>

            <div className="p-2.5 border border-[#C7A85A] bg-[#282110]">
              <div className="text-[10px] text-[#C7A85A]">OVERLAP AREA</div>
              <div className="text-lg font-bold font-tech text-[#E7E3D4]">8.7 km²</div>
            </div>

            <div className="p-2.5 border border-[#C7A85A] bg-[#282110]">
              <div className="text-[10px] text-[#C7A85A]">OVERLAP PERCENTAGE</div>
              <div className="text-lg font-bold font-tech text-[#C7A85A]">20.3%</div>
            </div>
          </div>
        </div>
      )}

      {/* Main Full-Screen Reserve Map Canvas */}
      <div className="flex-1 w-full min-h-[500px] relative border border-[#30382C]">
        <ReserveMapCanvas
          stations={stations}
          tigers={tigers}
          compareTigerIds={compareMode ? compareIds : null}
          onStationSelect={(st) => setSelectedStation(st)}
        />

        {/* Clicked Station Detail Drawer Modal (User prompt requirement 8) */}
        {selectedStation && (
          <div className="absolute top-4 right-4 z-30 w-80 bg-[#0B0D0A] border-2 border-[#C7A85A] p-4 text-xs space-y-3 bracket-corners shadow-2xl font-mono">
            <div className="flex justify-between items-start border-b border-[#30382C] pb-2">
              <div>
                <div className="text-[10px] text-[#7C9A72] uppercase">STATION TELEMETRY DRAWER</div>
                <div className="text-base font-bold font-tech text-[#C7A85A]">{selectedStation.name}</div>
              </div>
              <button
                onClick={() => setSelectedStation(null)}
                className="text-[#7C9A72] hover:text-[#E7E3D4] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2 text-[11px] text-[#E7E3D4]">
              <div>
                GPS: <strong className="text-[#C7A85A]">{selectedStation.latitude}° N &nbsp; {selectedStation.longitude}° E</strong>
              </div>
              <div>
                CAPTURES: <strong className="text-[#7C9A72]">{selectedStation.totalCaptures.toLocaleString()}</strong>
              </div>
              <div>
                INDIVIDUALS IDENTIFIED:
                <div className="flex gap-1.5 pt-1">
                  {selectedStation.identifiedTigers.map((tId) => (
                    <span key={tId} className="px-2 py-0.5 border border-[#30382C] bg-[#161B14] text-[#C7A85A] font-bold">
                      {tId}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                LAST CAPTURE: <strong className="text-[#E7E3D4]">{selectedStation.lastCapture}</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
