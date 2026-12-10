import React, { useState, useEffect, useRef } from 'react';
import { Crosshair, Shield, Maximize2, Play } from 'lucide-react';
import { StageItem } from '../types/portfolio';
import slide1Poster from '../assets/images/regenerated_image_1791054859893.png';

interface FuturisticSquarePortalProps {
  currentStage: StageItem;
  onExploreFilm?: (stage: StageItem) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const FuturisticSquarePortal: React.FC<FuturisticSquarePortalProps> = ({
  currentStage,
  onExploreFilm,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isRackFocusing, setIsRackFocusing] = useState(false);
  const prevStageIdRef = useRef(currentStage.id);

  // Trigger camera lens zoom & rack focus on stage change
  useEffect(() => {
    if (prevStageIdRef.current !== currentStage.id) {
      prevStageIdRef.current = currentStage.id;
      setIsRackFocusing(true);

      const timer = setTimeout(() => {
        setIsRackFocusing(false);
      }, 750);

      return () => clearTimeout(timer);
    }
  }, [currentStage.id]);

  return (
    <div className="relative flex flex-col items-center justify-center text-center z-20 select-none px-4">
      {/* Outer Atmospheric Ambience Glow matching 3:4 Portrait Ratio */}
      <div className="absolute w-[240px] h-[320px] sm:w-[290px] sm:h-[380px] rounded-3xl bg-radial from-white/10 to-transparent blur-3xl pointer-events-none animate-holo-pulse" />

      {/* Main Interactive Futuristic Portrait Mechanism - 3:4 ratio for full poster visibility */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => setIsHovered((prev) => !prev)}
        className="group relative w-44 sm:w-50 md:w-54 aspect-[3/4] flex items-center justify-center cursor-pointer sm:cursor-default transition-all duration-500 animate-subtle-float touch-manipulation"
        title={currentStage.title}
      >
        {/* Inner Futuristic Viewport Box - Unobstructed Borderless Artwork Display */}
        <div
          className={`relative w-full h-full rounded-xl overflow-hidden bg-black flex items-center justify-center shadow-[0_20px_60px_rgba(0,0,0,0.95)] border border-white/10 transition-all duration-500 ${
            isRackFocusing ? 'scale-105 border-white/40 shadow-[0_0_35px_rgba(255,255,255,0.35)]' : ''
          }`}
        >
          {/* Picture Thumbnail fitted inside the Box - Unique to every slide */}
          <img
            key={`${currentStage.id}-${currentStage.posterUrl}`}
            src={
              currentStage.posterUrl ||
              (currentStage.stageNumber === 4
                ? '/waqt_poster.jpg'
                : currentStage.stageNumber === 3
                  ? '/stage3_poster.jpg'
                  : currentStage.stageNumber === 2
                    ? '/stage2_poster.jpg'
                    : slide1Poster)
            }
            alt={currentStage.title}
            referrerPolicy="no-referrer"
            onError={(e) => {
              const defaultFallbacks: Record<string, string> = {
                'stage-1': '/dakait_poster.jpg',
                'stage-2': '/stage2_poster.jpg',
                'stage-3': '/stage3_poster.jpg',
                'stage-4': '/waqt_poster.jpg',
              };
              const target = e.currentTarget as HTMLImageElement;
              const fallback = defaultFallbacks[currentStage.id] || '/waqt_poster.jpg';
              if (target.src !== fallback && !target.src.endsWith(fallback)) {
                target.src = fallback;
              }
            }}
            className={`w-full h-full object-cover rounded-lg transition-all duration-300 animate-slow-breathe ${
              isRackFocusing
                ? 'blur-sm brightness-125'
                : 'opacity-100 blur-0'
            } group-hover:blur-sm group-hover:brightness-60 group-hover:scale-105 ${
              isHovered ? 'blur-sm brightness-60 scale-105' : ''
            }`}
          />

          {/* Hover / Tap Overlay: EXPLORE option */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-all duration-300 pointer-events-auto z-20 ${
              isHovered ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
            }`}
          >
            {currentStage.youtubeUrl ? (
              <a
                href={currentStage.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="px-4.5 py-1.5 sm:px-5 sm:py-2 rounded-full bg-zinc-800/90 hover:bg-zinc-700 active:bg-zinc-650 text-zinc-200 hover:text-white border border-zinc-600/60 hover:border-zinc-400 text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] uppercase shadow-[0_8px_30px_rgba(0,0,0,0.85)] backdrop-blur-md transform scale-95 group-hover:scale-100 hover:scale-105 transition-all duration-200 cursor-pointer select-none flex items-center gap-1.5 group/btn"
                title={`Watch ${currentStage.title} on YouTube`}
              >
                <span>EXPLORE</span>
                <Play className="w-2.5 h-2.5 fill-current opacity-80 group-hover/btn:scale-110 transition-transform" />
              </a>
            ) : currentStage.driveUrl ? (
              <a
                href={currentStage.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="px-4.5 py-1.5 sm:px-5 sm:py-2 rounded-full bg-zinc-800/90 hover:bg-zinc-700 active:bg-zinc-650 text-zinc-200 hover:text-white border border-zinc-600/60 hover:border-zinc-400 text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] uppercase shadow-[0_8px_30px_rgba(0,0,0,0.85)] backdrop-blur-md transform scale-95 group-hover:scale-100 hover:scale-105 transition-all duration-200 cursor-pointer select-none flex items-center gap-1.5 group/btn"
                title={`Watch ${currentStage.title} on Google Drive`}
              >
                <span>EXPLORE</span>
                <Play className="w-2.5 h-2.5 fill-current opacity-80 group-hover/btn:scale-110 transition-transform" />
              </a>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onExploreFilm) onExploreFilm(currentStage);
                }}
                className="px-4.5 py-1.5 sm:px-5 sm:py-2 rounded-full bg-zinc-800/90 hover:bg-zinc-700 active:bg-zinc-650 text-zinc-200 hover:text-white border border-zinc-600/60 hover:border-zinc-400 text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] uppercase shadow-[0_8px_30px_rgba(0,0,0,0.85)] backdrop-blur-md transform scale-95 group-hover:scale-100 hover:scale-105 transition-all duration-200 cursor-pointer select-none flex items-center gap-1.5"
              >
                <span>EXPLORE</span>
              </button>
            )}
          </div>

          {/* Temporary Focus Lock during rack focus */}
          {isRackFocusing && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-24 h-24 border border-white/30 animate-ping rounded-lg" />
              <div className="absolute text-[9px] font-mono text-white/90 tracking-widest uppercase bg-black/90 px-2.5 py-1 rounded border border-white/20">
                FOCUS LOCK // 24FPS
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Film Title & Production Label */}
      <div className="mt-2 flex flex-col items-center">
        <h2 className="text-2xl sm:text-3xl font-black tracking-[0.25em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)] uppercase leading-tight">
          {currentStage.title}
        </h2>
        <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.3em] uppercase text-white/50 mt-1 select-none">
          B09 PRODUCTIONS
        </span>
      </div>
    </div>
  );
};
