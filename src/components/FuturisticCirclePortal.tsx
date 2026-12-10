import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Radio, Disc, Crosshair, Focus } from 'lucide-react';
import { StageItem } from '../types/portfolio';

interface FuturisticCirclePortalProps {
  currentStage: StageItem;
  onExploreFilm: (stage: StageItem) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const FuturisticCirclePortal: React.FC<FuturisticCirclePortalProps> = ({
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
      {/* Outer Holographic Ambience Glow */}
      <div className="absolute w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] rounded-full bg-radial from-white/10 via-cyan-500/5 to-transparent blur-3xl pointer-events-none animate-holo-pulse" />

      {/* Main Interactive Futuristic Circle Mechanism */}
      <div
        onClick={() => onExploreFilm(currentStage)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center cursor-pointer transition-transform duration-500 hover:scale-[1.03]"
        title={currentStage.title}
      >
        {/* Ring 1: Outer Precision Azimuth & Coordinate Ring */}
        <div
          className={`absolute inset-0 rounded-full border border-white/20 border-dashed transition-all duration-700 pointer-events-none ${
            isHovered ? 'animate-spin-slow scale-105 border-white/60' : 'animate-spin-slow'
          }`}
        >
          {/* Cardinal Coordinate Markers */}
          <span className="absolute top-1 left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-widest text-white/50">
            000°
          </span>
          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] font-mono tracking-widest text-white/50">
            180°
          </span>
          <span className="absolute left-1 top-1/2 -translate-y-1/2 text-[9px] font-mono tracking-widest text-white/50">
            270°
          </span>
          <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[9px] font-mono tracking-widest text-white/50">
            090°
          </span>
        </div>

        {/* Ring 2: Counter-Rotating Mechanical Sci-Fi Iris */}
        <div
          className={`absolute inset-4 sm:inset-6 rounded-full border border-white/15 transition-all duration-700 pointer-events-none ${
            isHovered ? 'animate-spin-reverse-slow border-white/40' : 'animate-spin-reverse-slow'
          }`}
        >
          {/* Subtle Sci-Fi Ticks */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-white/60" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/60" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
        </div>

        {/* Ring 3: Inner High-Tech Energy Halo with Lens Focus Rack */}
        <div
          className={`absolute inset-8 sm:inset-10 rounded-full border-2 border-white/40 group-hover:border-white transition-all duration-500 pointer-events-none z-10 ${
            isRackFocusing
              ? 'portal-focus-rack border-cyan-300'
              : 'shadow-[0_0_30px_rgba(255,255,255,0.3)] group-hover:shadow-[0_0_50px_rgba(255,255,255,0.7)]'
          }`}
        />

        {/* Core: Circular Masked Movie Picture Thumbnail (NO PLAY BUTTON) */}
        <div
          className={`relative w-44 h-44 sm:w-56 sm:h-56 md:w-68 md:h-68 rounded-full overflow-hidden bg-black shadow-2xl border-2 border-white/40 group-hover:border-cyan-300 transition-all duration-500 ${
            isRackFocusing ? 'scale-105' : 'scale-100'
          }`}
        >
          {/* Picture Thumbnail inside the Circle */}
          <img
            src={currentStage.posterUrl}
            alt={currentStage.title}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-all duration-700 ${
              isRackFocusing
                ? 'scale-125 blur-sm brightness-125'
                : 'opacity-95 group-hover:opacity-100 group-hover:scale-108 blur-0 brightness-105'
            }`}
          />

          {/* Subtle Holographic Scanline Overlay */}
          <div className="absolute inset-0 scanline-overlay pointer-events-none opacity-30 group-hover:opacity-15 transition-opacity" />

          {/* Sci-Fi Radar Sweep Line */}
          <div className="absolute inset-0 pointer-events-none animate-radar-sweep bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />

          {/* Subtle Vignette Rim */}
          <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_60%,rgba(0,0,0,0.6)_100%] pointer-events-none" />

          {/* Stage Number Floating Tag inside core */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-black/75 border border-white/20 text-[10px] font-mono tracking-widest text-cyan-300 backdrop-blur-md shadow-md">
            STAGE // 0{currentStage.stageNumber}
          </div>

          {/* Temporary Focus Lock Caliper during rack focus */}
          {isRackFocusing && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-24 h-24 rounded-full border border-cyan-400/80 animate-ping" />
              <div className="absolute text-[9px] font-mono text-cyan-300 tracking-widest uppercase bg-black/80 px-2 py-0.5 rounded">
                CALIBRATING // f/1.4
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Futuristic Typography Title & Telemetry Lockup */}
      <div className="mt-5 space-y-1.5 max-w-lg">
        {/* Micro Telemetry Bar */}
        <div className="flex items-center justify-center gap-3 text-[11px] font-mono uppercase tracking-[0.3em] text-cyan-300/80">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            {currentStage.category}
          </span>
          <span className="text-white/30">|</span>
          <span>{currentStage.year}</span>
          <span className="text-white/30">|</span>
          <span>{currentStage.credits?.camera?.split(' ')[0] || 'CINEMA 8K'}</span>
        </div>

        {/* Bold Futuristic Film Title */}
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] uppercase">
          {currentStage.title}
        </h2>

        {/* Minimal Subtitle */}
        <p className="text-xs sm:text-sm text-zinc-300/90 font-light tracking-wide max-w-md mx-auto line-clamp-1">
          {currentStage.subtitle}
        </p>
      </div>
    </div>
  );
};
