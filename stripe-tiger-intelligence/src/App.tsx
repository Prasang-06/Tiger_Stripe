import React, { useState, useEffect } from 'react';
import { LandingScreen } from './components/LandingScreen';
import { Header } from './components/Header';
import { Sidebar, ActiveTab } from './components/Sidebar';
import { OverviewDeck } from './components/OverviewDeck';
import { LiveProcessingPipeline } from './components/LiveProcessingPipeline';
import { BlankCleanerPanel } from './components/BlankCleanerPanel';
import { OccupancyPanel } from './components/OccupancyPanel';
import { TigerDatabase } from './components/TigerDatabase';
import { TigerProfileView } from './components/TigerProfileView';
import { ForensicIdentificationLab } from './components/ForensicIdentificationLab';
import { TerritoryMapPage } from './components/TerritoryMapPage';
import { AlertCenter } from './components/AlertCenter';
import { ForensicReview } from './components/ForensicReview';
import { RunHistoryPage } from './components/RunHistoryPage';
import { IdentifyTigerPanel } from './components/IdentifyTigerPanel';

import {
  INITIAL_TIGERS,
  INITIAL_STATIONS,
  INITIAL_RUNS,
  INITIAL_ALERTS,
  INITIAL_CAPTURES_FOR_REVIEW
} from './data/mockDatabase';

import { Tiger, CameraStation, ProcessingRun, IntelligenceAlert, Capture } from './types/intelligence';
import { db } from './utils/db';

export function App() {
  const [isInitialized, setIsInitialized] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');

  // Database State
  const [tigers, setTigers] = useState<Tiger[]>(INITIAL_TIGERS);
  const [stations, setStations] = useState<CameraStation[]>(INITIAL_STATIONS);
  const [runs, setRuns] = useState<ProcessingRun[]>(INITIAL_RUNS);
  const [alerts, setAlerts] = useState<IntelligenceAlert[]>([]);
  const [captures, setCaptures] = useState<Capture[]>(INITIAL_CAPTURES_FOR_REVIEW);

  // Load persisted alerts on mount
  useEffect(() => {
    db.intelligenceAlerts.toArray().then(setAlerts).catch(() => setAlerts(INITIAL_ALERTS));
  }, []);

  // Selected Target state
  const [selectedTigerId, setSelectedTigerId] = useState<string>('T-017');
  const [viewMode, setViewMode] = useState<'main' | 'tiger-profile' | 'identification-lab'>('main');

  // Replay Run Overlay trigger
  const [isReplayingRun, setIsReplayingRun] = useState(false);

  // Navigation handlers
  const handleSelectTiger = (tigerId: string) => {
    setSelectedTigerId(tigerId);
    setViewMode('identification-lab');
  };

  const handleSelectTigerProfile = (tigerId: string) => {
    setSelectedTigerId(tigerId);
    setViewMode('tiger-profile');
  };

  const handleVerifyCapture = (captureId: string, assignedTigerId: string) => {
    // Mark capture as verified
    setCaptures((prev) =>
      prev.map((c) => (c.id === captureId ? { ...c, isVerified: true, tigerId: assignedTigerId } : c))
    );

    // Update tiger capture count
    setTigers((prev) =>
      prev.map((t) =>
        t.id === assignedTigerId
          ? {
              ...t,
              capturesCount: t.capturesCount + 1,
              lastSeen: '18 AUG 2026'
            }
          : t
      )
    );
  };

  const pendingReviewCount = captures.filter((c) => !c.isVerified).length;
  const unresolvedAlertCount = alerts.filter((a) => !a.read).length;

  if (!isInitialized) {
    return <LandingScreen onComplete={() => setIsInitialized(true)} />;
  }

  return (
    <div className="h-screen w-screen bg-[#0B0D0A] text-[#E7E3D4] font-mono-tech flex flex-col overflow-hidden select-none">
      {/* System Header */}
      <Header
        onReplayRunClick={() => {
          setActiveTab('runs');
          setIsReplayingRun(true);
        }}
        activeAlertCount={unresolvedAlertCount}
        onAlertsClick={() => {
          setActiveTab('alerts');
          setViewMode('main');
        }}
      />

      {/* Main Command Deck Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            setActiveTab(tab);
            setViewMode('main');
          }}
          pendingReviewCount={pendingReviewCount}
          unresolvedAlertCount={unresolvedAlertCount}
        />

        {/* Content View Area */}
        <main className="flex-1 h-full overflow-hidden relative">
          {viewMode === 'tiger-profile' ? (
            <TigerProfileView
              tigerId={selectedTigerId}
              tigers={tigers}
              stations={stations}
              onBack={() => setViewMode('main')}
            />
          ) : viewMode === 'identification-lab' ? (
            <ForensicIdentificationLab
              tigers={tigers}
              selectedTigerId={selectedTigerId}
              onSelectTiger={(tId) => setSelectedTigerId(tId)}
            />
          ) : (
            <>
              {activeTab === 'overview' && (
                <OverviewDeck
                  tigers={tigers}
                  stations={stations}
                  alerts={alerts}
                  onSelectTiger={handleSelectTiger}
                  onNavigateTab={(tab) => setActiveTab(tab)}
                  onStationSelect={(st) => {
                    setActiveTab('territory');
                  }}
                />
              )}

              {activeTab === 'pipeline' && <LiveProcessingPipeline />}

              {activeTab === 'individuals' && (
                <TigerDatabase
                  tigers={tigers}
                  stations={stations}
                  onSelectTigerProfile={handleSelectTigerProfile}
                />
              )}

              {activeTab === 'territory' && <TerritoryMapPage stations={stations} tigers={tigers} />}

              {activeTab === 'stations' && <TerritoryMapPage stations={stations} tigers={tigers} />}

              {activeTab === 'alerts' && (
                <AlertCenter
                  alerts={alerts}
                  stations={stations}
                  tigers={tigers}
                  onSelectTiger={handleSelectTigerProfile}
                />
              )}

              {activeTab === 'review' && (
                <ForensicReview
                  captures={captures}
                  tigers={tigers}
                  onVerifyCapture={handleVerifyCapture}
                />
              )}

              {activeTab === 'runs' && (
                <RunHistoryPage
                  runs={runs}
                  isReplayingRun={isReplayingRun}
                  onStartReplay={() => setIsReplayingRun(true)}
                  onCloseReplay={() => setIsReplayingRun(false)}
                />
              )}

              {/* Cleaner Tab */}
              {activeTab === 'cleaner' && (
                <BlankCleanerPanel />
              )}
              {/* Occupancy Tab */}
              {activeTab === 'occupancy' && (
                <OccupancyPanel />
              )}
              {/* Identify Tab */}
              {activeTab === 'identify' && (
                <IdentifyTigerPanel />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
