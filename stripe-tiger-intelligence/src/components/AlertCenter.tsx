import React, { useState } from 'react';
import { IntelligenceAlert, CameraStation, Tiger } from '../types/intelligence';
import { ReserveMapCanvas } from './ReserveMapCanvas';
import { AlertTriangle, MapPin, ChevronRight, ShieldAlert, ArrowRight } from 'lucide-react';

interface AlertCenterProps {
  alerts: IntelligenceAlert[];
  stations: CameraStation[];
  tigers: Tiger[];
  onSelectTiger: (tigerId: string) => void;
}

export const AlertCenter: React.FC<AlertCenterProps> = ({
  alerts,
  stations,
  tigers,
  onSelectTiger
}) => {
  const [selectedAlert, setSelectedAlert] = useState<IntelligenceAlert | null>(alerts[0]);
  const [filterSeverity, setFilterSeverity] = useState<string>('ALL');

  const filteredAlerts = alerts.filter((a) => {
    if (filterSeverity === 'ALL') return true;
    return a.severity === filterSeverity;
  });

  return (
    <div className="h-full w-full flex flex-col p-4 sm:p-6 bg-[#0B0D0A] font-mono-tech select-none overflow-y-auto space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#30382C] pb-4 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#B74B3C] uppercase font-bold">
            <AlertTriangle className="w-4 h-4 animate-pulse" />
            <span>REAL-TIME THREAT &amp; TERRITORIAL ALERT CENTER</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#E7E3D4] font-tech uppercase tracking-wide">
            INTELLIGENCE ALERT TERMINAL
          </h2>
        </div>

        {/* Filter severity */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#7C9A72]">PRIORITY:</span>
          {['ALL', 'HIGH', 'MEDIUM', 'LOW'].map((sev) => (
            <button
              key={sev}
              onClick={() => setFilterSeverity(sev)}
              className={`px-3 py-1 border transition-colors cursor-pointer text-[11px] ${
                filterSeverity === sev
                  ? 'border-[#B74B3C] bg-[#231210] text-[#B74B3C] font-bold'
                  : 'border-[#30382C] bg-[#0B0D0A] text-[#7C9A72] hover:border-[#7C9A72]'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Main Split Grid: Alert Log List vs Dynamic Radar Map Target Lock */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Active Alerts Feed (User ASCII match) */}
        <div className="lg:col-span-6 space-y-3">
          <div className="text-xs text-[#7C9A72] font-tech font-bold uppercase pb-1 border-b border-[#30382C]">
            ACTIVE ALERTS LOG
          </div>

          <div className="space-y-3">
            {filteredAlerts.map((alt) => {
              const isSelected = selectedAlert?.id === alt.id;

              return (
                <div
                  key={alt.id}
                  onClick={() => setSelectedAlert(alt)}
                  className={`p-4 border bg-[#0E120C] cursor-pointer transition-all duration-150 bracket-corners ${
                    isSelected
                      ? 'border-[#B74B3C] bg-[#1A1210] shadow-[0_0_15px_rgba(183,75,60,0.2)]'
                      : 'border-[#30382C] hover:border-[#C7A85A]'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold uppercase ${
                          alt.severity === 'HIGH'
                            ? 'bg-[#B74B3C] text-[#0B0D0A]'
                            : 'bg-[#C7A85A] text-[#0B0D0A]'
                        }`}
                      >
                        {alt.severity}
                      </span>
                      <span className="font-tech font-bold text-sm text-[#E7E3D4]">{alt.title}</span>
                    </div>
                    <span className="text-xs text-[#7C9A72] font-mono">{alt.timestamp}</span>
                  </div>

                  <p className="text-xs text-[#7C9A72] pt-2 line-clamp-2">{alt.details}</p>

                  <div className="pt-3 border-t border-[#30382C] mt-2 flex justify-between items-center text-[11px]">
                    <span className="text-[#C7A85A] font-bold">{alt.tigerName} ({alt.tigerId})</span>
                    <span className="text-[#7C9A72] flex items-center gap-1">
                      <span>FLY MAP TO LOCATION</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Flying Map Radar Target Lock & Deviation Metrics (User prompt requirement 10) */}
        <div className="lg:col-span-6 border border-[#30382C] bg-[#0E120C] p-4 bracket-corners space-y-4 flex flex-col justify-between">
          {selectedAlert && (
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-[#30382C] pb-2 text-xs font-tech font-bold">
                <span className="text-[#B74B3C] flex items-center gap-2 uppercase">
                  <ShieldAlert className="w-4 h-4" />
                  <span>TARGET MAP COORDINATE LOCK: {selectedAlert.tigerId}</span>
                </span>
                <span className="text-[#7C9A72] font-mono">{selectedAlert.id}</span>
              </div>

              {/* Target Map View */}
              <div className="h-64 w-full border border-[#B74B3C]">
                <ReserveMapCanvas
                  stations={stations}
                  tigers={tigers}
                  selectedTigerId={selectedAlert.tigerId}
                  focusedLocation={selectedAlert.location}
                />
              </div>

              {/* Spatial Threshold Deviation Details (User prompt ASCII match) */}
              {selectedAlert.rangeShiftKm2 && (
                <div className="p-4 border border-[#B74B3C] bg-[#1C1210] space-y-3">
                  <div className="text-xs text-[#B74B3C] font-tech font-bold uppercase">
                    RANGE DEVIATION ANALYSIS
                  </div>

                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex justify-between text-[#7C9A72]">
                      <span>PREVIOUS RANGE</span>
                      <span>{selectedAlert.previousRangeKm2 || 24.4} km²</span>
                    </div>

                    <div className="flex justify-between text-[#E7E3D4]">
                      <span>CURRENT RANGE</span>
                      <span>{selectedAlert.currentRangeKm2 || 42.8} km²</span>
                    </div>

                    <div className="flex justify-between text-[#C7A85A] font-bold">
                      <span>SHIFT</span>
                      <span>+{selectedAlert.rangeShiftKm2} km²</span>
                    </div>

                    <div className="flex justify-between text-[#7C9A72]">
                      <span>THRESHOLD</span>
                      <span>{selectedAlert.thresholdKm2 || 15.0} km²</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#B74B3C] text-xs font-bold text-[#B74B3C] flex items-center justify-between">
                    <span>STATUS: ⚠ SIGNIFICANT DEVIATION DETECTED</span>
                    <button
                      onClick={() => onSelectTiger(selectedAlert.tigerId)}
                      className="px-3 py-1 bg-[#B74B3C] text-[#0B0D0A] hover:bg-[#E7E3D4] transition-colors cursor-pointer"
                    >
                      OPEN DOSSIER
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
