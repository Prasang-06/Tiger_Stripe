import React from 'react';
import { MapPin,
  LayoutDashboard,
  GitBranch,
  Cat,
  Compass,
  Radio,
  AlertTriangle,
  UserCheck,
  History,
  Settings,
  Database,
  Zap,
  Search
} from 'lucide-react';

export type ActiveTab =
  | 'overview'
  | 'pipeline'
  | 'individuals'
  | 'territory'
  | 'stations'
  | 'alerts'
  | 'review'
  | 'runs'
  | 'catalog'
  | 'cleaner'
  | 'occupancy'
  | 'identify';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  pendingReviewCount: number;
  unresolvedAlertCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  pendingReviewCount,
  unresolvedAlertCount
}) => {
  const navItems = [
    { id: 'overview', label: 'OVERVIEW', icon: LayoutDashboard },
    { id: 'pipeline', label: 'PIPELINE', icon: GitBranch },
    { id: 'individuals', label: 'INDIVIDUALS', icon: Cat },
    { id: 'territory', label: 'TERRITORY', icon: Compass },
    { id: 'stations', label: 'STATIONS', icon: Radio },
    {
      id: 'alerts',
      label: 'ALERTS',
      icon: AlertTriangle,
      badge: unresolvedAlertCount > 0 ? unresolvedAlertCount : undefined,
      badgeColor: 'bg-[#B74B3C] text-[#0B0D0A]'
    },
    {
      id: 'review',
      label: 'REVIEW',
      icon: UserCheck,
      badge: pendingReviewCount > 0 ? pendingReviewCount : undefined,
      badgeColor: 'bg-[#C7A85A] text-[#0B0D0A]'
    },
    { id: 'runs', label: 'RUNS', icon: History },
    { id: 'catalog', label: 'CATALOG', icon: Database },
    { id: 'occupancy', label: 'OCCUPANCY', icon: MapPin },
    { id: 'identify', label: 'IDENTIFY', icon: Search },
  ];

  return (
    <aside className="w-48 sm:w-56 bg-[#0B0D0A] border-r border-[#30382C] flex flex-col justify-between select-none shrink-0 font-mono-tech">
      {/* Navigation List */}
      <div className="py-4 space-y-1">
        <div className="px-4 text-[10px] text-[#7C9A72] uppercase tracking-widest mb-3 font-semibold">
          NAVIGATION TERMINAL
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as ActiveTab)}
              className={`w-full px-4 py-2.5 flex items-center justify-between text-xs font-tech font-bold uppercase transition-colors cursor-pointer text-left border-l-2 ${
                isActive
                  ? 'border-[#C7A85A] bg-[#161B14] text-[#C7A85A]'
                  : 'border-transparent text-[#7C9A72] hover:text-[#E7E3D4] hover:bg-[#121610]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#C7A85A]' : 'text-[#7C9A72]'}`} />
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span className={`text-[10px] px-1.5 py-0.2 font-mono font-bold rounded-sm ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer System Meta */}
      <div className="p-4 border-t border-[#30382C] space-y-2 text-[11px] text-[#30382C]">
        <div className="flex items-center justify-between">
          <span>MODEL: YOLOv9-STRIPE</span>
          <span className="text-[#7C9A72]">v4.2</span>
        </div>
        <div className="flex items-center justify-between">
          <span>DATABASE: POSTGIS-BIO</span>
          <span className="text-[#7C9A72]">CONNECTED</span>
        </div>
        <div className="pt-2 flex items-center justify-between text-[#7C9A72]">
          <span className="flex items-center gap-1">
            <Settings className="w-3 h-3" /> SETTINGS
          </span>
          <span className="text-[9px] uppercase tracking-widest text-[#30382C]">SECURE</span>
        </div>
      </div>
    </aside>
  );
};
