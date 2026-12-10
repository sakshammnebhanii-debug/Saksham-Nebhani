import React from 'react';
import { motion } from 'framer-motion';

interface CinematicLetterboxOverlayProps {
  isActive: boolean;
}

export const CinematicLetterboxOverlay: React.FC<CinematicLetterboxOverlayProps> = ({
  isActive,
}) => {
  return (
    <div className="pointer-events-none select-none">
      {/* Top Letterbox Bar */}
      <motion.div
        initial={false}
        animate={{
          height: isActive ? 'clamp(36px, 7vh, 64px)' : 0,
          opacity: isActive ? 1 : 0,
        }}
        transition={{
          duration: isActive ? 0.42 : 0.6,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="fixed top-0 left-0 right-0 z-25 bg-black shadow-[0_12px_30px_rgba(0,0,0,0.95)] overflow-hidden will-change-[height,opacity]"
      >
        {/* Subtle optical gate hairline */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </motion.div>

      {/* Bottom Letterbox Bar */}
      <motion.div
        initial={false}
        animate={{
          height: isActive ? 'clamp(36px, 7vh, 64px)' : 0,
          opacity: isActive ? 1 : 0,
        }}
        transition={{
          duration: isActive ? 0.42 : 0.6,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="fixed bottom-0 left-0 right-0 z-25 bg-black shadow-[0_-12px_30px_rgba(0,0,0,0.95)] overflow-hidden will-change-[height,opacity]"
      >
        {/* Subtle optical gate hairline */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </motion.div>
    </div>
  );
};
