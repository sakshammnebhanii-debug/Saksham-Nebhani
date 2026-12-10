import React from 'react';
import { ArrowUpRight, Film, ChevronRight, Play, Sparkles } from 'lucide-react';
import { StageItem } from '../types/portfolio';

interface EditorialStageViewProps {
  currentStage: StageItem;
  stages: StageItem[];
  currentIndex: number;
  onSelectIndex: (index: number) => void;
  onExploreStage: (stage: StageItem) => void;
  onOpenVideoConfig: () => void;
}

export const EditorialStageView: React.FC<EditorialStageViewProps> = ({
  currentStage,
  stages,
  currentIndex,
  onSelectIndex,
  onExploreStage,
  onOpenVideoConfig,
}) => {
  return (
    <div className="relative w-full h-full flex flex-col justify-between px-6 sm:px-12 pt-24 sm:pt-28 pb-8 z-20 pointer-events-none">
      {/* Left Editorial Focus Zone */}
      <div className="max-w-xl pointer-events-auto space-y-4 sm:space-y-6">
        {/* Stage numbering & Category */}
        <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-amber-300/90">
          <span className="px-2 py-0.5 rounded bg-white/10 backdrop-blur-md border border-white/20">
            Stage 0{currentStage.stageNumber}
          </span>
          <span>·</span>
          <span>{currentStage.category}</span>
          <span>·</span>
          <span>{currentStage.year}</span>
        </div>

        {/* Big Editorial Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.05] drop-shadow-md">
          {currentStage.title}
        </h1>

        {/* Subtitle / Logline */}
        <p className="text-sm sm:text-base text-zinc-200/90 font-light leading-relaxed max-w-lg drop-shadow">
          {currentStage.subtitle}
        </p>

        {/* Action Button cluster */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={() => onExploreStage(currentStage)}
            className="px-6 py-3 bg-white text-black hover:bg-zinc-200 rounded-full text-xs uppercase tracking-widest font-semibold flex items-center gap-2 transition-all duration-200 shadow-xl cursor-pointer group"
          >
            <span>Explore Director's Cut</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

          <button
            onClick={onOpenVideoConfig}
            className="px-4 py-3 bg-black/40 hover:bg-black/70 border border-white/20 hover:border-white/50 rounded-full text-xs uppercase tracking-widest font-medium text-white backdrop-blur-md transition-all cursor-pointer"
            title="Update background video for this stage"
          >
            Replace Video
          </button>
        </div>
      </div>

      {/* Bottom Interactive Stage Filmstrip Dock */}
      <div className="w-full pointer-events-auto pt-8">
        <div className="flex items-center justify-between mb-3 text-xs font-mono uppercase tracking-wider text-zinc-400">
          <span className="flex items-center gap-2">
            <Film className="w-3.5 h-3.5 text-amber-400" />
            <span>Curated Stages Timeline</span>
          </span>
          <span className="hidden sm:inline text-zinc-500">
            {currentIndex + 1} of {stages.length}
          </span>
        </div>

        {/* Horizontal Filmstrip Cards */}
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
          {stages.map((stage, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={stage.id}
                onClick={() => onSelectIndex(idx)}
                className={`relative flex-shrink-0 w-44 sm:w-56 h-24 rounded-lg overflow-hidden border text-left transition-all duration-300 cursor-pointer group ${
                  isActive
                    ? 'border-amber-400 ring-2 ring-amber-400/30 scale-[1.02] shadow-2xl'
                    : 'border-white/20 hover:border-white/60 opacity-60 hover:opacity-90'
                }`}
              >
                {/* Thumbnail background */}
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
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-2 left-2.5 right-2.5 space-y-0.5">
                  <div className="flex items-center justify-between text-[10px] font-mono text-zinc-300">
                    <span>0{stage.stageNumber}</span>
                    <span>{stage.year}</span>
                  </div>
                  <p className="text-xs font-bold text-white truncate">{stage.title}</p>
                </div>

                {/* Active indicator bar */}
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-amber-400" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
