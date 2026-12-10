import React from 'react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { StageItem } from '../types/portfolio';

interface ProjectCarouselProps {
  stages: StageItem[];
  currentIndex: number;
  onSelectIndex: (index: number) => void;
  onExploreProject: (stage: StageItem) => void;
}

export const ProjectCarousel: React.FC<ProjectCarouselProps> = ({
  stages,
  currentIndex,
  onSelectIndex,
  onExploreProject,
}) => {
  const handlePrev = () => {
    onSelectIndex((currentIndex - 1 + stages.length) % stages.length);
  };

  const handleNext = () => {
    onSelectIndex((currentIndex + 1) % stages.length);
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto flex flex-col items-center justify-center px-4 py-8">
      {/* 3D Stage Viewer Canvas */}
      <div className="relative w-full h-[380px] sm:h-[440px] flex items-center justify-center perspective-[1200px] overflow-visible">
        {stages.map((stage, idx) => {
          const offset = idx - currentIndex;
          const isActive = offset === 0;

          // Only render visible adjacent cards for optimal performance
          if (Math.abs(offset) > 2) return null;

          const translateX = offset * 280; // Distance between cards
          const translateZ = isActive ? 60 : -100 * Math.abs(offset);
          const rotateY = offset * -18;
          const scale = isActive ? 1.05 : 0.85;
          const opacity = isActive ? 1 : Math.max(0.3, 1 - Math.abs(offset) * 0.4);
          const zIndex = 20 - Math.abs(offset);

          return (
            <div
              key={stage.id}
              onClick={() => onSelectIndex(idx)}
              style={{
                transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity,
                zIndex,
              }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer select-none"
            >
              <div className="group relative w-[240px] h-[320px] sm:w-[280px] sm:h-[380px] rounded-xl overflow-hidden border border-white/20 shadow-2xl bg-zinc-950/80 backdrop-blur-md transition-transform duration-300 group-hover:border-white/60">
                {/* Stage Thumbnail / Poster */}
                <img
                  src={
                    stage.posterUrl ||
                    (stage.stageNumber === 4
                      ? '/waqt_poster.jpg'
                      : stage.stageNumber === 3
                        ? '/stage3_poster.jpg'
                        : stage.stageNumber === 2
                          ? '/stage2_poster.jpg'
                          : '/dakait_poster.jpg')
                  }
                  alt={stage.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const defaultFallbacks: Record<string, string> = {
                      'stage-1': '/dakait_poster.jpg',
                      'stage-2': '/stage2_poster.jpg',
                      'stage-3': '/stage3_poster.jpg',
                      'stage-4': '/waqt_poster.jpg',
                    };
                    const target = e.currentTarget as HTMLImageElement;
                    const fallback = defaultFallbacks[stage.id] || '/waqt_poster.jpg';
                    if (target.src !== fallback && !target.src.endsWith(fallback)) {
                      target.src = fallback;
                    }
                  }}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-105 transition-all duration-500"
                />

                {/* Dark gradient scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-white/70">
                  <span>Stage {stage.stageNumber.toString().padStart(2, '0')}</span>
                  <span>{stage.year}</span>
                </div>

                {/* Bottom Content Info */}
                <div className="absolute bottom-4 left-4 right-4 space-y-1.5">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-white/60 block">
                    {stage.category}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-tight">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-zinc-300 line-clamp-1">{stage.subtitle}</p>

                  {/* Explore Button */}
                  {isActive && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onExploreProject(stage);
                      }}
                      className="mt-3 w-full py-2 px-3 bg-white/10 hover:bg-white text-white hover:text-black border border-white/30 rounded-lg text-xs font-semibold uppercase tracking-wider backdrop-blur-md flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer"
                    >
                      <span>Explore Stage</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {/* Navigation Arrows */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:left-6 z-30 w-11 h-11 rounded-full border border-white/20 bg-black/50 hover:bg-white hover:text-black text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 cursor-pointer shadow-lg"
          aria-label="Previous Project"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-6 z-30 w-11 h-11 rounded-full border border-white/20 bg-black/50 hover:bg-white hover:text-black text-white backdrop-blur-md flex items-center justify-center transition-all duration-200 cursor-pointer shadow-lg"
          aria-label="Next Project"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Stage Dots & Indicators */}
      <div className="flex items-center gap-2 mt-4">
        {stages.map((stage, idx) => (
          <button
            key={stage.id}
            onClick={() => onSelectIndex(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              idx === currentIndex ? 'w-8 bg-white' : 'w-2 bg-white/30 hover:bg-white/60'
            }`}
            aria-label={`Go to stage ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
