import React from 'react';
import { Shield, Radio, RotateCcw, AlertTriangle, Cpu } from 'lucide-react';

interface HeaderProps {
  onReplayRunClick: () => void;
  activeAlertCount: number;
  onAlertsClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onReplayRunClick,
  activeAlertCount,
  onAlertsClick
}) => {
  return (
    <header className="h-14 border-b border-[#30382C] bg-[#0B0D0A] text-[#E7E3D4] px-4 sm:px-6 flex items-center justify-between font-mono-tech select-none shrink-0">
      {/* Left Branding & System Status */}
      <div className="flex items-center gap-4 sm:gap-6">
        <div className="flex items-center gap-2 text-[#E7E3D4] font-tech text-lg font-bold tracking-wider uppercase">
          <Shield className="w-5 h-5 text-[#C7A85A]" />
          <span>STRIPE</span>
        </div>

        <div className="h-4 w-[1px] bg-[#30382C] hidden sm:block" />

        <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 bg-[#161B14] border border-[#30382C] text-xs text-[#7C9A72]">
          <span className="w-2 h-2 rounded-full bg-[#7C9A72] animate-pulse" />
          <span className="font-semibold tracking-wider">OPERATIONAL</span>
        </div>

        <div className="text-xs text-[#7C9A72] hidden md:block">
          18 AUG 2026 // <span className="text-[#C7A85A]">04:17:32 UTC</span>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-[#7C9A72] hidden xl:flex">
          <Radio className="w-3.5 h-3.5 text-[#C7A85A]" />
          <span>184 STATIONS LIVE</span>
        </div>
      </div>

      {/* Right Action Tools & Alerts */}
      <div className="flex items-center gap-3">
        {/* Replay Run Button */}
        <button
          onClick={onReplayRunClick}
          className="px-3 py-1.5 bg-[#161B14] border border-[#C7A85A] text-[#C7A85A] text-xs font-tech font-bold tracking-wider hover:bg-[#C7A85A] hover:text-[#0B0D0A] transition-colors flex items-center gap-2 cursor-pointer bracket-corners"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>REPLAY RUN #00842</span>
        </button>

        {/* Alerts Pill */}
        <button
          onClick={onAlertsClick}
          className={`px-3 py-1.5 border text-xs font-tech font-bold flex items-center gap-2 transition-colors cursor-pointer ${
            activeAlertCount > 0
              ? 'border-[#B74B3C] bg-[#231210] text-[#B74B3C] animate-pulse'
              : 'border-[#30382C] bg-[#161B14] text-[#7C9A72]'
          }`}
        >
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>{activeAlertCount} ALERTS</span>
        </button>

        <div className="h-4 w-[1px] bg-[#30382C] hidden sm:block" />

        <div className="text-xs text-[#30382C] hidden lg:block">
          LAT 21.1738° N | LON 77.9481° E
        </div>
      </div>
    </header>
  );
};
