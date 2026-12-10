import React from 'react';
import { Camera } from 'lucide-react';
import { StageItem } from '../types/portfolio';

interface CenterBottomNavigatorProps {
  stages: StageItem[];
  currentIndex: number;
  onSelectIndex: (index: number) => void;
  onOpenGuide: () => void;
  isMenuOpen?: boolean;
  isMuted?: boolean;
  onToggleMute?: () => void;
}

export const CenterBottomNavigator: React.FC<CenterBottomNavigatorProps> = ({
  stages,
  currentIndex,
  onOpenGuide,
  isMenuOpen = false,
}) => {
  return (
    <div className="fixed bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center select-none pointer-events-auto touch-manipulation">
      {/* Film Title preview above dock on upcoming stages */}
      {(stages[currentIndex]?.stageNumber >= 5 || stages[currentIndex]?.category?.toLowerCase().includes('upcoming')) && (
        <div className="mb-2 text-center pointer-events-none animate-fade-in flex flex-col items-center">
          <div className="text-xs sm:text-sm font-black tracking-[0.45em] uppercase text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            {stages[currentIndex]?.title}
          </div>
          <span className="text-[9px] font-mono tracking-[0.3em] uppercase text-white/50 mt-0.5">
            B09 PRODUCTIONS
          </span>
        </div>
      )}

      {/* Upgraded Glowing Cinema Camera Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onOpenGuide();
        }}
        onTouchEnd={(e) => {
          e.stopPropagation();
          onOpenGuide();
        }}
        className={`group relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full border text-zinc-200 hover:text-white shadow-[0_0_18px_rgba(255,255,255,0.45),0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_28px_rgba(255,255,255,0.85)] active:scale-95 transition-all duration-300 cursor-pointer touch-manipulation select-none ${
          isMenuOpen
            ? 'bg-zinc-700 border-white scale-105 shadow-[0_0_25px_rgba(255,255,255,0.8)]'
            : 'bg-zinc-850 hover:bg-zinc-750 active:bg-zinc-700 border-zinc-500/80 hover:border-white'
        }`}
        aria-label="Open Director's Menu (About, Brands I've Worked With, My Films)"
        title="About · Brands I've Worked With · My Films"
      >
        {/* Breathing ambient optical halo */}
        <div className="absolute -inset-1 rounded-full bg-white/20 blur-sm pointer-events-none animate-pulse" />

        {/* Central Camera Icon */}
        <Camera className="relative z-10 w-4 h-4 text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.8)] transition-transform group-hover:scale-110" />
      </button>
    </div>
  );
};
