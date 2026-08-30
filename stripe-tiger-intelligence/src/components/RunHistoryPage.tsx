import React, { useState, useEffect } from 'react';
import { ProcessingRun } from '../types/intelligence';
import { Play, CheckCircle2, RotateCcw, ArrowRight, Layers, Filter, Eye, Zap, Database, Compass, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

interface RunHistoryPageProps {
  runs: ProcessingRun[];
  isReplayingRun: boolean;
  onStartReplay: () => void;
  onCloseReplay: () => void;
}

export const RunHistoryPage: React.FC<RunHistoryPageProps> = ({
  runs,
  isReplayingRun,
  onStartReplay,
  onCloseReplay
}) => {
  const [currentReplayPhase, setCurrentReplayPhase] = useState(0);

  const replayPhases = [
    { phase: 'PHASE 01', title: 'INGESTING', detail: '2,841,932 FRAMES STREAMING INTO MEMORY BUFFERS', icon: Layers },
    { phase: 'PHASE 02', title: 'BLANK FILTER', detail: '917,914 BLANK VEGETATION FRAMES QUARANTINED', icon: Filter },
    { phase: 'PHASE 03', title: 'TIGER DETECTION', detail: '4,827 TIGER SUBJECT BOUNDING BOXES LOCKED', icon: Eye },
    { phase: 'PHASE 04', title: 'STRIPE EXTRACTION', detail: 'BIOMETRIC FLANK PATTERNS SCANNING & BINARIZING', icon: Zap },
    { phase: 'PHASE 05', title: 'DATABASE MATCH', detail: 'NEAREST NEIGHBOR VECTOR SEARCH ACROSS 47 INDIVIDUALS', icon: Database },
    { phase: 'PHASE 06', title: 'GIS UPDATE', detail: 'TOPOGRAPHIC CONVEX HULLS & HOME RANGES RECALCULATING', icon: Compass },
    { phase: 'PHASE 07', title: 'ALERT ENGINE', detail: '4 TERRITORIAL BOUNDARY DEVIATION ALERTS GENERATED', icon: AlertTriangle }
  ];

  useEffect(() => {
    if (!isReplayingRun) {
      setCurrentReplayPhase(0);
      return;
    }

    const interval = setInterval(() => {
      setCurrentReplayPhase((prev) => {
        if (prev < replayPhases.length - 1) {
          return prev + 1;
        } else {
          clearInterval(interval);
          // Trigger tactical confetti
          try {
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 },
              colors: ['#C7A85A', '#7C9A72', '#E7E3D4']
            });
          } catch (e) {
            // Ignore fallback
          }
          return prev;
        }
      });
    }, 1400);

    return () => clearInterval(interval);
  }, [isReplayingRun, replayPhases.length]);

  return (
    <div className="h-full w-full flex flex-col p-4 sm:p-6 bg-[#0B0D0A] font-mono-tech select-none overflow-y-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#30382C] pb-4 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#7C9A72] uppercase font-bold">
            <RotateCcw className="w-4 h-4 text-[#C7A85A]" />
            <span>SYSTEM AUDIT &amp; EXECUTION REPLAY</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#E7E3D4] font-tech uppercase tracking-wide">
            PROCESSING RUN HISTORY &amp; REPLAY ENGINE
          </h2>
        </div>

        <button
          onClick={onStartReplay}
          className="px-6 py-3 bg-[#161B14] border-2 border-[#C7A85A] text-[#C7A85A] font-tech font-bold text-sm tracking-wider uppercase cursor-pointer hover:bg-[#C7A85A] hover:text-[#0B0D0A] transition-colors flex items-center gap-2 bracket-corners shadow-[0_0_20px_rgba(199,168,90,0.2)]"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>REPLAY RUN #00842</span>
        </button>
      </div>

      {/* Main Runs List (User ASCII exact match) */}
      <div className="space-y-4">
        {runs.map((r) => (
          <div
            key={r.id}
            className="border border-[#30382C] bg-[#0E120C] p-6 bracket-corners space-y-4 hover:border-[#C7A85A] transition-colors"
          >
            <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-[#30382C] pb-3 gap-2">
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold font-tech text-[#C7A85A]">{r.id}</span>
                <span className="text-xs text-[#7C9A72]">{r.startedAt} — {r.completedAt}</span>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="px-2 py-0.5 border border-[#7C9A72] bg-[#162114] text-[#7C9A72] font-bold">
                  ● {r.status}
                </span>
                <button
                  onClick={onStartReplay}
                  className="px-3 py-1 bg-[#161B14] border border-[#C7A85A] text-[#C7A85A] hover:bg-[#C7A85A] hover:text-[#0B0D0A] transition-colors cursor-pointer text-xs font-tech font-bold uppercase"
                >
                  REPLAY
                </button>
              </div>
            </div>

            {/* Step Pipeline Breakdown Schematic (User prompt exact match) */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#E7E3D4]">
              <span className="p-2 border border-[#30382C] bg-[#121610]">
                {r.totalImages.toLocaleString()} IMAGES
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#30382C]" />

              <span className="p-2 border border-[#7C9A72] bg-[#162114] text-[#7C9A72]">
                {r.retainedImages.toLocaleString()} RETAINED
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#30382C]" />

              <span className="p-2 border border-[#B74B3C] bg-[#231210] text-[#B74B3C]">
                {r.blankImages.toLocaleString()} BLANK
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#30382C]" />

              <span className="p-2 border border-[#30382C] bg-[#121610]">
                {r.tigerDetections.toLocaleString()} TIGER DETECTIONS
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#30382C]" />

              <span className="p-2 border border-[#C7A85A] bg-[#282110] text-[#C7A85A]">
                {r.newIndividuals} INDIVIDUALS
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#30382C]" />

              <span className="p-2 border border-[#30382C] bg-[#121610]">
                {r.newCapturesCount} NEW CAPTURES
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#30382C]" />

              <span className="p-2 border border-[#B74B3C] bg-[#231210] text-[#B74B3C]">
                {r.alertsTriggered} ALERTS
              </span>
            </div>

            <div className="pt-2 border-t border-[#30382C] text-xs text-[#7C9A72] flex justify-between">
              <span>STORAGE SAVED: <strong className="text-[#C7A85A]">{r.storageSavedGb} GB</strong></span>
              <span>TIME SAVED: <strong className="text-[#E7E3D4]">{r.processingTimeSaved}</strong></span>
            </div>
          </div>
        ))}
      </div>

      {/* FULL-SCREEN REPLAY RUN CINEMATIC OVERLAY MODAL (Requirement 16) */}
      <AnimatePresence>
        {isReplayingRun && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B0D0A]/95 backdrop-blur-md p-6 sm:p-12 flex flex-col justify-between font-mono-tech select-none scanlines"
          >
            {/* Top Bar */}
            <div className="flex justify-between items-center border-b border-[#30382C] pb-4">
              <div className="flex items-center gap-3">
                <RotateCcw className="w-5 h-5 text-[#C7A85A] animate-spin" />
                <span className="font-tech text-lg font-bold text-[#E7E3D4] uppercase tracking-wider">
                  CINEMATIC EXECUTION REPLAY // RUN #00842
                </span>
              </div>
              <button
                onClick={onCloseReplay}
                className="px-4 py-2 border border-[#30382C] bg-[#161B14] text-[#E7E3D4] hover:border-[#C7A85A] cursor-pointer text-xs font-tech font-bold uppercase"
              >
                CLOSE REPLAY
              </button>
            </div>

            {/* Central Animated Phase Showcase */}
            <div className="max-w-4xl mx-auto w-full text-center space-y-8 my-auto">
              <div className="inline-block px-4 py-1 bg-[#161B14] border border-[#C7A85A] text-[#C7A85A] text-xs font-bold tracking-widest uppercase">
                {replayPhases[currentReplayPhase].phase}
              </div>

              <h2 className="text-4xl sm:text-6xl font-bold font-tech text-[#E7E3D4] uppercase tracking-tight">
                {replayPhases[currentReplayPhase].title}
              </h2>

              <p className="text-sm sm:text-base text-[#7C9A72] max-w-xl mx-auto tracking-wider uppercase">
                {replayPhases[currentReplayPhase].detail}
              </p>

              {/* Animated Particle Matrix Box */}
              <div className="h-44 w-full border-2 border-[#C7A85A] bg-[#0A0D08] relative overflow-hidden flex items-center justify-center bracket-corners shadow-[0_0_30px_rgba(199,168,90,0.2)]">
                <div className="grid grid-cols-12 gap-2 w-full p-4">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        scale: [0.9, 1.1, 0.9],
                        opacity: [0.4, 1, 0.4],
                        backgroundColor: i % 3 === 0 ? '#C7A85A' : '#7C9A72'
                      }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: (i % 6) * 0.1 }}
                      className="h-6 border border-[#30382C] rounded-sm"
                    />
                  ))}
                </div>

                <motion.div
                  animate={{ left: ['0%', '100%', '0%'] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  className="absolute top-0 bottom-0 w-[3px] bg-[#C7A85A] shadow-[0_0_15px_#C7A85A]"
                />
              </div>

              {/* Completion Readout Banner on Phase 7 Completion */}
              {currentReplayPhase === replayPhases.length - 1 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-6 border-2 border-[#7C9A72] bg-[#162114] bracket-corners space-y-2 text-center"
                >
                  <div className="text-2xl font-bold font-tech text-[#7C9A72] uppercase">RUN COMPLETE</div>
                  <div className="text-sm font-mono text-[#E7E3D4] tracking-wider">
                    47 INDIVIDUALS | 12 NEW CAPTURES | 4 ALERTS | 184.7 GB RECOVERED
                  </div>
                </motion.div>
              )}
            </div>

            {/* Bottom Phase Progress Tracker */}
            <div className="border-t border-[#30382C] pt-4 space-y-2">
              <div className="flex justify-between text-xs text-[#7C9A72]">
                <span>PROGRESS: {currentReplayPhase + 1} / {replayPhases.length} PHASES</span>
                <span>{Math.floor(((currentReplayPhase + 1) / replayPhases.length) * 100)}%</span>
              </div>
              <div className="h-2 w-full bg-[#161B14] border border-[#30382C] overflow-hidden">
                <div
                  className="h-full bg-[#C7A85A] transition-all duration-500"
                  style={{ width: `${((currentReplayPhase + 1) / replayPhases.length) * 100}%` }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
