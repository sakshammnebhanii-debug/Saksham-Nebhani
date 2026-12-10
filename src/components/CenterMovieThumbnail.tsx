import React, { useState } from 'react';
import { Play, ArrowUpRight, Film } from 'lucide-react';
import { StageItem } from '../types/portfolio';

interface CenterMovieThumbnailProps {
  currentStage: StageItem;
  onExploreFilm: (stage: StageItem) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const CenterMovieThumbnail: React.FC<CenterMovieThumbnailProps> = ({
  currentStage,
  onExploreFilm,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center text-center z-20 select-none px-4">
      {/* Small Movie Thumbnail Container at Center */}
      <div
        onClick={() => onExploreFilm(currentStage)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative w-48 h-64 sm:w-56 sm:h-72 md:w-64 md:h-80 rounded-xl overflow-hidden border border-white/30 bg-black/40 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.8)] hover:border-white/90 hover:scale-[1.03] transition-all duration-500 cursor-pointer"
      >
        {/* Poster / Video Thumbnail */}
        <img
          src={currentStage.posterUrl}
          alt={currentStage.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
        />

        {/* Cinematic Vignette Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30 group-hover:from-black/80 transition-colors" />

        {/* Stage Index Badge */}
        <div className="absolute top-3 left-3 text-[11px] font-mono tracking-widest text-white/80 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded border border-white/10">
          0{currentStage.stageNumber}
        </div>

        {/* Center Play Icon Hover Overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-white group-hover:text-black transition-all duration-300 shadow-2xl">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </div>
        </div>

        {/* Bottom Thumbnail Info */}
        <div className="absolute bottom-3 left-3 right-3 text-left space-y-0.5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-300/90 block">
            {currentStage.category}
          </span>
          <p className="text-xs text-white/70 font-mono">{currentStage.year}</p>
        </div>
      </div>

      {/* Movie Title & Logline Below Thumbnail */}
      <div className="mt-5 space-y-1 max-w-md">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white drop-shadow-lg">
          {currentStage.title}
        </h2>
        <p className="text-xs sm:text-sm text-zinc-300 font-light drop-shadow line-clamp-1">
          {currentStage.subtitle}
        </p>
      </div>
    </div>
  );
};
