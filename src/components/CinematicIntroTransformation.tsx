import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CinematicIntroTransformationProps {
  onComplete: () => void;
  creatorName?: string;
}

export const CinematicIntroTransformation: React.FC<CinematicIntroTransformationProps> = ({
  onComplete,
  creatorName = 'KABIR DHAWAN',
}) => {
  const [phase, setPhase] = useState<'ignite' | 'open' | 'done'>('ignite');
  const [isSkipping, setIsSkipping] = useState(false);

  // Trigger phase sequence with silky smooth timings
  useEffect(() => {
    // Phase 1: Anamorphic flare strike and typography ignition (0s -> 1.3s)
    const openTimer = setTimeout(() => {
      setPhase('open');
    }, 1350);

    // Phase 2: Shutters glide apart, rack-focus pulls into sharp focus, completes at 3.0s
    const doneTimer = setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 3100);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  // Handle immediate smooth skip on click or keypress
  const handleSmoothSkip = useCallback(() => {
    if (phase === 'done' || isSkipping) return;
    setIsSkipping(true);
    setPhase('open');
    setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 550);
  }, [phase, isSkipping, onComplete]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
        handleSmoothSkip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSmoothSkip]);

  if (phase === 'done') return null;

  const isOpening = phase === 'open';

  return (
    <div
      onClick={handleSmoothSkip}
      className={`fixed inset-0 z-50 overflow-hidden select-none cursor-pointer transition-opacity duration-700 ${
        isSkipping ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* 1. TOP CINEMA SHUTTER CURTAIN */}
      <motion.div
        initial={{ height: '50vh' }}
        animate={{
          height: isOpening ? '0vh' : '50vh',
          borderBottomWidth: isOpening ? '0px' : '1px',
        }}
        transition={{
          duration: isSkipping ? 0.55 : 1.35,
          ease: [0.16, 1, 0.3, 1], // Ultra-smooth cinema ease-out
        }}
        className="fixed top-0 left-0 right-0 z-40 bg-black border-b border-white/15 overflow-hidden will-change-[height] shadow-[0_25px_50px_rgba(0,0,0,1)] flex flex-col justify-end"
      >
        {/* Subtle carbon-black gradient & optical hairline */}
        <div className="w-full h-full bg-gradient-to-t from-zinc-950 via-black to-black opacity-90" />
        <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />
      </motion.div>

      {/* 2. BOTTOM CINEMA SHUTTER CURTAIN */}
      <motion.div
        initial={{ height: '50vh' }}
        animate={{
          height: isOpening ? '0vh' : '50vh',
          borderTopWidth: isOpening ? '0px' : '1px',
        }}
        transition={{
          duration: isSkipping ? 0.55 : 1.35,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="fixed bottom-0 left-0 right-0 z-40 bg-black border-t border-white/15 overflow-hidden will-change-[height] shadow-[0_-25px_50px_rgba(0,0,0,1)] flex flex-col justify-start"
      >
        <div className="w-full h-full bg-gradient-to-b from-zinc-950 via-black to-black opacity-90" />
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
      </motion.div>

      {/* 3. OPTICAL SEAM GLOW & ANAMORPHIC HORIZONTAL FLARE STREAK */}
      <AnimatePresence>
        {!isOpening && (
          <div className="fixed inset-0 z-45 pointer-events-none flex items-center justify-center">
            {/* Center Projector Aperture Dot */}
            <motion.div
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{
                scale: [0.1, 1.8, 1.2],
                opacity: [0, 1, 0.85],
              }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="absolute w-4 h-4 rounded-full bg-white shadow-[0_0_40px_15px_rgba(255,255,255,0.9),0_0_80px_30px_rgba(250,204,21,0.5),0_0_120px_50px_rgba(56,189,248,0.4)]"
            />

            {/* Horizontal Anamorphic Blue & Amber Streak Line */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{
                scaleX: [0, 0.45, 1.35, 2.2],
                opacity: [0, 0.95, 0.8, 0],
              }}
              transition={{
                duration: 1.4,
                times: [0, 0.3, 0.75, 1],
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_24px_4px_rgba(56,189,248,0.85),0_0_50px_10px_rgba(251,191,36,0.6)] will-change-transform"
            />

            {/* Soft Ambient Lens Diffusion Halo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: [0, 0.7, 0.3], scale: [0.8, 1.4, 1.8] }}
              transition={{ duration: 1.3, ease: 'easeOut' }}
              className="absolute w-[600px] h-[300px] rounded-full bg-radial from-amber-500/20 via-cyan-500/10 to-transparent blur-3xl pointer-events-none"
            />
          </div>
        )}
      </AnimatePresence>

      {/* 4. CINEMATIC DIRECTORIAL TYPOGRAPHY REVEAL - ONLY KABIR DHAWAN */}
      <AnimatePresence>
        {!isOpening && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.94, filter: 'blur(12px)' }}
            animate={{
              opacity: [0, 1, 1],
              y: [16, 0, 0],
              scale: [0.94, 1, 1.02],
              filter: ['blur(12px)', 'blur(0px)', 'blur(0px)'],
            }}
            exit={{
              opacity: 0,
              y: -16,
              scale: 1.06,
              filter: 'blur(14px)',
              transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
            }}
            transition={{
              duration: 1.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="fixed inset-0 z-50 pointer-events-none flex flex-col items-center justify-center text-center px-4"
          >
            {/* Monumental Director Title - Sole Text on Screen */}
            <motion.h1
              initial={{ letterSpacing: '0.22em' }}
              animate={{ letterSpacing: '0.38em' }}
              transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-[0.38em] text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-100 to-zinc-400 drop-shadow-[0_4px_30px_rgba(0,0,0,0.95)]"
            >
              {creatorName}
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. TRANSIENT OPTICAL LIGHT WASH ON SHUTTER SEPARATION */}
      {isOpening && (
        <motion.div
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
          className="fixed inset-0 z-35 pointer-events-none bg-gradient-to-b from-amber-500/10 via-transparent to-cyan-500/10 mix-blend-screen"
        />
      )}
    </div>
  );
};
