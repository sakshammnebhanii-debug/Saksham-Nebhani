import React from 'react';
import { StageItem } from '../types/portfolio';
import slide1Poster from '../assets/images/regenerated_image_1791054859893.png';

interface StageEdgePeekProps {
  stage: StageItem;
  direction: 'left' | 'right';
  onClick: () => void;
}

export const StageEdgePeek: React.FC<StageEdgePeekProps> = ({
  stage,
  direction,
  onClick,
}) => {
  const isStage5or6 = stage.stageNumber >= 5 || stage.category?.toLowerCase().includes('upcoming');
  const defaultPoster =
    stage.stageNumber === 4
      ? '/waqt_poster.jpg'
      : stage.stageNumber === 3
        ? '/stage3_poster.jpg'
        : stage.stageNumber === 2
          ? '/stage2_poster.jpg'
          : slide1Poster;
  const posterSrc = stage.posterUrl || defaultPoster;
  const isLeft = direction === 'left';

  return (
    <div
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className={`group fixed top-1/2 -translate-y-1/2 z-30 flex items-center cursor-pointer select-none touch-manipulation focus:outline-none ${
        isLeft ? 'left-0' : 'right-0'
      }`}
      aria-label={`Switch to ${isLeft ? 'previous' : 'next'} stage: ${stage.title}`}
      title={stage.title}
    >
      {/* Peek Container: ~1/4 exposed thumbnail peeking from edge without text or arrow icons */}
      <div
        className={`relative w-22 sm:w-28 md:w-36 aspect-[3/4] overflow-hidden transition-all duration-500 ease-out backdrop-blur-md ${
          isLeft
            ? 'rounded-r-2xl border-r-2 border-y border-white/20 group-hover:border-white/50 shadow-[12px_0_40px_rgba(0,0,0,0.9)] -translate-x-[68%] group-hover:-translate-x-[48%]'
            : 'rounded-l-2xl border-l-2 border-y border-white/20 group-hover:border-white/50 shadow-[-12px_0_40px_rgba(0,0,0,0.9)] translate-x-[68%] group-hover:translate-x-[48%]'
        } ${isStage5or6 ? 'bg-zinc-900 group-hover:bg-zinc-850' : 'bg-black/90'}`}
      >
        {isStage5or6 ? (
          /* For Upcoming stages: Clean Dark Background with no poster */
          <div className="w-full h-full bg-zinc-900 group-hover:bg-zinc-850 flex items-center justify-center transition-colors duration-500">
            <div
              className={`absolute inset-0 pointer-events-none ${
                isLeft
                  ? 'bg-gradient-to-l from-black/50 to-transparent'
                  : 'bg-gradient-to-r from-black/50 to-transparent'
              }`}
            />
          </div>
        ) : (
          /* For active films: Poster thumbnail with blur */
          <>
            <img
              src={posterSrc}
              alt={stage.title}
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/dakait_poster.jpg';
              }}
              className="w-full h-full object-cover blur-[4px] group-hover:blur-[1.5px] brightness-70 group-hover:brightness-95 scale-105 group-hover:scale-110 transition-all duration-500"
            />
            {/* Ambient Dark Gradient Vignette */}
            <div
              className={`absolute inset-0 pointer-events-none ${
                isLeft
                  ? 'bg-gradient-to-l from-black/60 to-transparent'
                  : 'bg-gradient-to-r from-black/60 to-transparent'
              }`}
            />
          </>
        )}
      </div>
    </div>
  );
};
