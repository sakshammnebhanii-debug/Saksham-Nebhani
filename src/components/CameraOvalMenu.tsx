import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CameraOvalMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAbout: () => void;
  onOpenCollaboration: () => void;
  onOpenMyFilms: () => void;
}

export const CameraOvalMenu: React.FC<CameraOvalMenuProps> = ({
  isOpen,
  onClose,
  onOpenAbout,
  onOpenCollaboration,
  onOpenMyFilms,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  // Close when pressing Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Subtle backdrop overlay to close on outside click */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
          />

          {/* Oval Box in Light Grey Colour */}
          <div className="fixed bottom-18 sm:bottom-22 left-1/2 -translate-x-1/2 z-50 w-[94vw] sm:w-auto max-w-max pointer-events-auto select-none">
            <motion.div
              ref={menuRef}
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="px-3 py-2 sm:px-6 sm:py-2.5 rounded-3xl sm:rounded-full bg-zinc-200/95 hover:bg-zinc-100 text-zinc-900 border border-white/80 shadow-[0_12px_35px_rgba(0,0,0,0.7),0_2px_8px_rgba(0,0,0,0.3)] backdrop-blur-md flex flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-3.5 transition-colors"
            >
              {/* Option 1: ABOUT */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAbout();
                }}
                className="px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold tracking-[0.18em] sm:tracking-[0.2em] uppercase text-zinc-900 hover:text-black hover:bg-zinc-300/80 active:bg-zinc-400/70 transition-all cursor-pointer whitespace-nowrap"
              >
                ABOUT
              </button>

              {/* Divider */}
              <span className="w-px h-3 bg-zinc-400/80" aria-hidden="true" />

              {/* Option 2: BRANDS I'VE WORKED WITH */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCollaboration();
                }}
                className="px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold tracking-[0.18em] sm:tracking-[0.2em] uppercase text-zinc-900 hover:text-black hover:bg-zinc-300/80 active:bg-zinc-400/70 transition-all cursor-pointer whitespace-nowrap"
              >
                BRANDS I'VE WORKED WITH
              </button>

              {/* Divider */}
              <span className="w-px h-3 bg-zinc-400/80" aria-hidden="true" />

              {/* Option 3: MY FILMS */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenMyFilms();
                }}
                className="px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-mono font-bold tracking-[0.18em] sm:tracking-[0.2em] uppercase text-zinc-900 hover:text-black hover:bg-zinc-300/80 active:bg-zinc-400/70 transition-all cursor-pointer whitespace-nowrap"
              >
                MY FILMS
              </button>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
