import React, { useState } from 'react';
import { Capture, Tiger } from '../types/intelligence';
import { generateCameraTrapSVG } from '../utils/imageGenerators';
import { UserCheck, CheckCircle2, AlertTriangle, Eye, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ForensicReviewProps {
  captures: Capture[];
  tigers: Tiger[];
  onVerifyCapture: (captureId: string, assignedTigerId: string) => void;
}

export const ForensicReview: React.FC<ForensicReviewProps> = ({
  captures,
  tigers,
  onVerifyCapture
}) => {
  const pendingCaptures = captures.filter((c) => !c.isVerified);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [verifiedNotification, setVerifiedNotification] = useState<string | null>(null);

  const currentCapture = pendingCaptures[currentIndex] || null;

  const handleDecision = (assignedId: string) => {
    if (!currentCapture) return;

    onVerifyCapture(currentCapture.id, assignedId);
    setVerifiedNotification(`HUMAN VERIFIED :: ${assignedId} :: MATCH ADDED TO DATABASE`);

    setTimeout(() => {
      setVerifiedNotification(null);
      if (currentIndex < pendingCaptures.length - 1) {
        setCurrentIndex((prev) => prev + 1);
      }
    }, 2000);
  };

  return (
    <div className="h-full w-full flex flex-col p-4 sm:p-6 bg-[#0B0D0A] font-mono-tech select-none overflow-y-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#30382C] pb-4 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#C7A85A] uppercase font-bold">
            <UserCheck className="w-4 h-4" />
            <span>HUMAN-IN-THE-LOOP FORENSIC TRIAGE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#E7E3D4] font-tech uppercase tracking-wide">
            AMBIGUOUS MATCH REVIEW ({pendingCaptures.length} PENDING)
          </h2>
        </div>

        <div className="text-xs text-[#7C9A72]">
          QUEUE STATUS: <strong className="text-[#C7A85A]">CONFIDENCE &lt; 85%</strong>
        </div>
      </div>

      {/* Verified Stamp Notification Toast */}
      <AnimatePresence>
        {verifiedNotification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-4 border-2 border-[#7C9A72] bg-[#162114] text-[#7C9A72] font-tech font-bold text-center text-sm uppercase tracking-wider bracket-corners shadow-[0_0_20px_rgba(124,154,114,0.3)] flex items-center justify-center gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-[#7C9A72]" />
            <span>{verifiedNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {currentCapture ? (
        /* Main Triage Interface (User ASCII exact match) */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Panel: NEW CAPTURE [TIGER IMAGE] */}
          <div className="lg:col-span-6 border border-[#30382C] bg-[#0E120C] p-4 bracket-corners space-y-4">
            <div className="flex justify-between items-center border-b border-[#30382C] pb-2 text-xs font-tech font-bold">
              <span className="text-[#C7A85A]">NEW UNASSIGNED CAPTURE: {currentCapture.id}</span>
              <span className="text-[#7C9A72]">{currentCapture.timestamp}</span>
            </div>

            <div className="relative">
              <img
                src={currentCapture.image}
                alt="New Capture"
                className="w-full h-80 object-cover border border-[#30382C]"
              />

              <div className="absolute bottom-3 left-3 bg-[#0B0D0A]/90 p-2.5 border border-[#30382C] text-xs space-y-1">
                <div className="text-[#7C9A72]">{currentCapture.stationName}</div>
                <div className="text-[#C7A85A]">GPS: {currentCapture.latitude}°N {currentCapture.longitude}°E</div>
              </div>
            </div>
          </div>

          {/* Right Panel: PREDICTED INDIVIDUALS & CANDIDATE SCORES */}
          <div className="lg:col-span-6 border border-[#30382C] bg-[#0E120C] p-4 bracket-corners space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-[#30382C] pb-2 text-xs font-tech font-bold">
                <span className="text-[#7C9A72] uppercase">PREDICTED INDIVIDUALS (AI MATRIX)</span>
                <span className="text-[#B74B3C] border border-[#B74B3C] px-2 py-0.5 bg-[#231210]">
                  MODEL CONFIDENCE AMBIGUOUS
                </span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {currentCapture.topMatches?.map((match) => (
                  <div key={match.tigerId} className="p-3 border border-[#30382C] bg-[#121610] space-y-1">
                    <div className="flex justify-between text-[#E7E3D4]">
                      <span className="font-bold font-tech text-sm">{match.tigerId}</span>
                      <span className="text-[#C7A85A] font-bold">{match.score}% MATCH</span>
                    </div>

                    <div className="h-3 w-full bg-[#161B14] border border-[#30382C] overflow-hidden">
                      <div className="h-full bg-[#C7A85A]" style={{ width: `${match.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Decision Action Buttons (User prompt exact match) */}
            <div className="space-y-3 pt-4 border-t border-[#30382C]">
              <div className="text-xs text-[#7C9A72] font-tech font-bold uppercase">
                HUMAN VERIFIER RESOLUTION:
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs font-tech font-bold">
                {currentCapture.topMatches?.map((match) => (
                  <button
                    key={match.tigerId}
                    onClick={() => handleDecision(match.tigerId)}
                    className="py-3 px-2 bg-[#161B14] border border-[#C7A85A] text-[#C7A85A] hover:bg-[#C7A85A] hover:text-[#0B0D0A] transition-colors cursor-pointer text-center bracket-corners"
                  >
                    [ {match.tigerId} ]
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs font-tech font-bold pt-2">
                <button
                  onClick={() => handleDecision(`T-${Math.floor(Math.random() * 80 + 50)}`)}
                  className="py-3 px-2 bg-[#161B14] border border-[#7C9A72] text-[#7C9A72] hover:bg-[#7C9A72] hover:text-[#0B0D0A] transition-colors cursor-pointer text-center"
                >
                  [ NEW INDIVIDUAL ]
                </button>

                <button
                  onClick={() => setCurrentIndex((prev) => (prev + 1) % pendingCaptures.length)}
                  className="py-3 px-2 bg-[#0B0D0A] border border-[#30382C] text-[#7C9A72] hover:border-[#E7E3D4] transition-colors cursor-pointer text-center"
                >
                  [ REVIEW LATER ]
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="py-20 text-center space-y-4 border border-[#30382C] bg-[#0E120C] bracket-corners">
          <CheckCircle2 className="w-12 h-12 text-[#7C9A72] mx-auto" />
          <h3 className="text-xl font-bold font-tech text-[#E7E3D4]">TRIAGE QUEUE CLEAR</h3>
          <p className="text-xs text-[#7C9A72]">All ambiguous camera trap frames verified by field human review.</p>
        </div>
      )}
    </div>
  );
};
