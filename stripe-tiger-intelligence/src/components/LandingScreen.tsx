import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Play, CheckCircle2, Cpu, Eye, Database, Globe, Layers, AlertCircle } from 'lucide-react';

interface LandingScreenProps {
  onComplete: () => void;
}

export const LandingScreen: React.FC<LandingScreenProps> = ({ onComplete }) => {
  const [isInitializing, setIsInitializing] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [processedFramesCount, setProcessedFramesCount] = useState(0);

  const initSteps = [
    { label: 'CAMERA NETWORK CONNECTED', detail: '184 Active Trap Stations Online' },
    { label: 'IMAGE INGESTION ONLINE', detail: 'Ingest Buffer Ready (2.8M Queue)' },
    { label: 'BLANK-FRAME FILTER READY', detail: 'Neural Noise Suppression Active' },
    { label: 'TIGER DETECTION MODEL READY', detail: 'YOLOv9-Forest Vision Matrix' },
    { label: 'STRIPE EXTRACTION ENGINE READY', detail: 'Biometric Flank Pattern Scanner' },
    { label: 'INDIVIDUAL DATABASE CONNECTED', detail: '47 Registered Tiger Vector Hulls' },
    { label: 'GIS ENGINE READY', detail: 'Topographic Spatial Mesh Loaded' }
  ];

  const handleStartInitialization = () => {
    setIsInitializing(true);
  };

  useEffect(() => {
    if (!isInitializing) return;

    // Step progression timer
    const stepInterval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev < initSteps.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 650);

    // Frame counter simulation
    const frameInterval = setInterval(() => {
      setProcessedFramesCount((prev) => {
        if (prev < 2841932) {
          return prev + Math.floor(Math.random() * 85000 + 45000);
        }
        return 2841932;
      });
    }, 80);

    // Auto-complete after all steps
    const completionTimer = setTimeout(() => {
      onComplete();
    }, 5500);

    return () => {
      clearInterval(stepInterval);
      clearInterval(frameInterval);
      clearTimeout(completionTimer);
    };
  }, [isInitializing, onComplete, initSteps.length]);

  return (
    <div className="fixed inset-0 z-50 bg-[#0B0D0A] text-[#E7E3D4] font-mono-tech overflow-hidden select-none bg-forest-texture scanlines">
      <AnimatePresence mode="wait">
        {!isInitializing ? (
          /* INITIAL LANDING COVER SCREEN */
          <motion.div
            key="cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6 }}
            className="h-full w-full flex flex-col justify-between p-6 sm:p-12 relative"
          >
            {/* Corner Decorative Reticles */}
            <div className="absolute top-6 left-6 text-xs text-[#7C9A72] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#7C9A72] animate-ping" />
              <span>SYS_REF: STRIPE-FOREST-GOV // CLASSIFIED</span>
            </div>
            <div className="absolute top-6 right-6 text-xs text-[#C7A85A]">
              LAT 21.1738° N // LON 77.9481° E
            </div>
            <div className="absolute bottom-6 left-6 text-xs text-[#30382C]">
              MODE: STANDBY // OPERATIONAL INTERFACE V4.2
            </div>
            <div className="absolute bottom-6 right-6 text-xs text-[#30382C]">
              DEPT OF FORESTS & WILDLIFE INTELLIGENCE
            </div>

            {/* Central Operational Header */}
            <div className="flex-1 flex flex-col items-center justify-center text-center max-w-4xl mx-auto space-y-8 my-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#161B14] border border-[#30382C] text-[#C7A85A] text-xs font-semibold tracking-widest uppercase">
                <Shield className="w-3.5 h-3.5" />
                STRIPE ENGINE v4.2 OPERATIONAL
              </div>

              <div className="space-y-3">
                <h1 className="text-5xl sm:text-7xl font-bold tracking-tight text-[#E7E3D4] font-tech uppercase drop-shadow-md">
                  STRIPE
                </h1>
                <p className="text-sm sm:text-base tracking-[0.3em] text-[#C7A85A] uppercase font-semibold">
                  WILDLIFE INTELLIGENCE SYSTEM
                </p>
                <div className="h-[1px] w-32 bg-[#30382C] mx-auto my-4" />
                <p className="text-xs sm:text-sm text-[#7C9A72] tracking-wider uppercase max-w-xl">
                  INDIVIDUAL TIGER IDENTIFICATION &amp; SPATIAL MONITORING
                </p>
              </div>

              {/* High-Voltage Initialize Button */}
              <motion.button
                whileHover={{ scale: 1.04, backgroundColor: '#C7A85A', color: '#0B0D0A' }}
                whileTap={{ scale: 0.96 }}
                onClick={handleStartInitialization}
                className="mt-6 px-10 py-5 bg-[#161B14] border-2 border-[#C7A85A] text-[#C7A85A] font-tech font-bold text-lg tracking-widest uppercase cursor-pointer relative group transition-colors duration-200 bracket-corners shadow-[0_0_25px_rgba(199,168,90,0.15)] hover:shadow-[0_0_35px_rgba(199,168,90,0.4)]"
              >
                <span className="flex items-center gap-3">
                  <Play className="w-5 h-5 fill-current" />
                  [ INITIALIZE SYSTEM ]
                </span>
              </motion.button>
            </div>

            {/* Bottom Ingest Metrics Readout */}
            <div className="border-t border-[#30382C] pt-6 grid grid-cols-2 sm:grid-cols-5 gap-4 text-center max-w-6xl mx-auto w-full">
              <div className="space-y-1">
                <div className="text-[10px] text-[#7C9A72] uppercase tracking-wider">CAMERA NETWORK</div>
                <div className="text-base sm:text-lg font-bold text-[#E7E3D4] font-tech">184 STATIONS</div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] text-[#7C9A72] uppercase tracking-wider">IMAGES PROCESSED</div>
                <div className="text-base sm:text-lg font-bold text-[#C7A85A] font-tech">2,841,932</div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] text-[#7C9A72] uppercase tracking-wider">INDIVIDUALS</div>
                <div className="text-base sm:text-lg font-bold text-[#E7E3D4] font-tech">47 TIGERS</div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] text-[#7C9A72] uppercase tracking-wider">LAST INGEST</div>
                <div className="text-base sm:text-lg font-bold text-[#E7E3D4] font-tech">04:17:32</div>
              </div>
              <div className="space-y-1 col-span-2 sm:col-span-1">
                <div className="text-[10px] text-[#7C9A72] uppercase tracking-wider">SYSTEM STATUS</div>
                <div className="text-base sm:text-lg font-bold text-[#7C9A72] font-tech flex items-center justify-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#7C9A72] animate-pulse" />
                  OPERATIONAL
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* INITIALIZATION ANIMATION SEQUENCE */
          <motion.div
            key="initialization"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full flex flex-col justify-between p-6 sm:p-12 relative bg-[#0B0D0A]"
          >
            {/* Header Status */}
            <div className="flex justify-between items-center border-b border-[#30382C] pb-4">
              <div className="flex items-center gap-3">
                <Cpu className="w-5 h-5 text-[#C7A85A] animate-spin" />
                <span className="font-tech text-lg font-bold tracking-widest text-[#E7E3D4]">
                  INITIALIZING STRIPE ENGINE...
                </span>
              </div>
              <div className="text-xs text-[#C7A85A] font-mono-tech">
                PROCESSED: {processedFramesCount.toLocaleString()} / 2,841,932 FRAMES
              </div>
            </div>

            {/* Main Boot Terminal & Thumbnail Stream Visualization */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 my-auto items-center">
              {/* Left Column: Terminal Checklist */}
              <div className="lg:col-span-6 space-y-3">
                <div className="text-xs text-[#7C9A72] tracking-wider uppercase mb-2">
                  // SYSTEM DIAGNOSTIC & MODULE INITIALIZATION
                </div>

                {initSteps.map((step, index) => {
                  const isDone = index <= activeStep;
                  const isCurrent = index === activeStep;

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.15 }}
                      className={`p-3 border text-xs sm:text-sm flex items-center justify-between transition-colors ${
                        isCurrent
                          ? 'border-[#C7A85A] bg-[#161B14] text-[#C7A85A]'
                          : isDone
                          ? 'border-[#30382C] bg-[#0E120C] text-[#E7E3D4]'
                          : 'border-[#1C2319] text-[#30382C]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-[#7C9A72]" />
                        ) : isCurrent ? (
                          <span className="w-4 h-4 rounded-full border-2 border-[#C7A85A] border-t-transparent animate-spin" />
                        ) : (
                          <span className="w-4 h-4 rounded-full border border-[#30382C]" />
                        )}
                        <span className="font-semibold">{step.label}</span>
                      </div>
                      <span className="text-[11px] text-[#7C9A72] hidden sm:inline">{step.detail}</span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Right Column: Visual Thumbnail Flow Diagram */}
              <div className="lg:col-span-6 border border-[#30382C] bg-[#0E120C] p-6 bracket-corners space-y-6">
                <div className="text-xs text-[#C7A85A] font-tech font-bold uppercase tracking-wider flex justify-between items-center">
                  <span>CAMERA TRAP INGESTION STREAM</span>
                  <span className="text-[#7C9A72] text-[11px]">STREAM_RATE: 45K FPS</span>
                </div>

                {/* Flowchart Schematic */}
                <div className="space-y-4 text-center">
                  <div className="p-2 border border-[#30382C] bg-[#161B14] text-xs font-mono text-[#E7E3D4]">
                    CAMERA TRAPS (184 STATIONS)
                  </div>

                  <div className="text-[#C7A85A] text-xs font-mono font-bold">↓ STREAMING THUMBNAILS</div>

                  {/* Thumbnail Flow Matrix Simulation */}
                  <div className="border border-[#30382C] bg-[#0A0D08] p-4 relative overflow-hidden h-36 flex items-center justify-center">
                    <div className="grid grid-cols-8 gap-1.5 w-full">
                      {Array.from({ length: 32 }).map((_, i) => {
                        const isTiger = i % 4 === 0;
                        return (
                          <motion.div
                            key={i}
                            animate={{
                              opacity: [0.3, 1, 0.4],
                              scale: isTiger ? [0.95, 1.05, 0.95] : [1, 1, 1],
                              borderColor: isTiger ? ['#C7A85A', '#7C9A72', '#C7A85A'] : ['#30382C', '#232C20', '#30382C']
                            }}
                            transition={{ duration: 1.2, repeat: Infinity, delay: (i % 8) * 0.1 }}
                            className={`h-6 border flex items-center justify-center text-[8px] font-mono ${
                              isTiger ? 'bg-[#232C20] text-[#C7A85A]' : 'bg-[#121610] text-[#30382C]'
                            }`}
                          >
                            {isTiger ? '▓ T' : '░'}
                          </motion.div>
                        );
                      })}
                    </div>

                    {/* Scanning Laser Beam */}
                    <motion.div
                      animate={{ top: ['0%', '100%', '0%'] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      className="absolute left-0 right-0 h-[2px] bg-[#C7A85A] shadow-[0_0_12px_#C7A85A]"
                    />
                  </div>

                  <div className="text-[#C7A85A] text-xs font-mono font-bold">↓ VISION FILTER</div>

                  <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                    <div className="p-2 border border-[#7C9A72] bg-[#162114] text-[#7C9A72]">
                      TIGER DETECTED (67.7%)
                    </div>
                    <div className="p-2 border border-[#30382C] bg-[#121610] text-[#7C9A72] opacity-60">
                      BLANK / EMPTY (32.3%)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Progress Bar */}
            <div className="space-y-2 border-t border-[#30382C] pt-4">
              <div className="flex justify-between text-xs text-[#7C9A72]">
                <span>INITIALIZING NEURAL EMBEDDINGS</span>
                <span>{Math.min(100, Math.floor(((activeStep + 1) / initSteps.length) * 100))}%</span>
              </div>
              <div className="h-2 w-full bg-[#161B14] border border-[#30382C] overflow-hidden">
                <motion.div
                  className="h-full bg-[#C7A85A]"
                  animate={{ width: `${((activeStep + 1) / initSteps.length) * 100}%` }}
                  transition={{ ease: 'easeOut' }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
