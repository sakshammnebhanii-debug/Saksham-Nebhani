import React from 'react';
import { ChevronRight } from 'lucide-react';
import { StageItem } from '../types/portfolio';
import slide1Poster from '../assets/images/regenerated_image_1791054859893.png';

interface NextStagePeekProps {
  nextStage: StageItem;
  onSelectNext: () => void;
}

export const NextStagePeek: React.FC<NextStagePeekProps> = ({
  nextStage,
  onSelectNext,
}) => {
  const defaultPoster =
    nextStage.stageNumber === 4
      ? '/waqt_poster.jpg'
      : nextStage.stageNumber === 3
        ? '/stage3_poster.jpg'
        : nextStage.stageNumber === 2
          ? '/stage2_poster.jpg'
          : slide1Poster;
  const posterSrc = nextStage.posterUrl || defaultPoster;

  return (
    <div
      onClick={onSelectNext}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectNext();
        }
      }}
      className="group fixed right-0 top-1/2 -translate-y-1/2 z-30 flex items-center cursor-pointer select-none touch-manipulation focus:outline-none"
      aria-label={`Switch to next stage: ${nextStage.title}`}
      title={`Next: ${nextStage.title}`}
    >
      {/* Peek Container: ~1/4 exposed thumbnail peeking from the right edge */}
      <div className="relative w-24 sm:w-32 md:w-40 aspect-[3/4] rounded-l-2xl overflow-hidden border-l-2 border-y border-white/25 group-hover:border-white/60 bg-black/90 shadow-[-12px_0_40px_rgba(0,0,0,0.9)] translate-x-[68%] group-hover:translate-x-[48%] transition-transform duration-500 ease-out backdrop-blur-md">
        {/* 1/4 Blurred Thumbnail Image */}
        <img
          src={posterSrc}
          alt={nextStage.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover blur-[4px] group-hover:blur-[1.5px] brightness-70 group-hover:brightness-95 scale-105 group-hover:scale-110 transition-all duration-500"
        />

        {/* Ambient Dark Gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent pointer-events-none" />

        {/* Exposed Peek Micro-Overlay */}
        <div className="absolute left-2 inset-y-0 flex flex-col justify-center items-center gap-1.5 pointer-events-none">
          <div className="w-5 h-5 rounded-full bg-black/70 border border-white/30 flex items-center justify-center text-white/90 group-hover:text-white shadow-md">
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
          <span className="[writing-mode:vertical-rl] text-[8.5px] font-mono tracking-[0.25em] text-white/70 uppercase">
            NEXT
          </span>
        </div>
      </div>
    </div>
  );
};
