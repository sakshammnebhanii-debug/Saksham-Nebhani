import React, { useState, useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { StageItem } from '../types/portfolio';

interface MyFilmsModalProps {
  isOpen: boolean;
  onClose: () => void;
  stages: StageItem[];
  currentIndex: number;
  onSelectStage: (index: number) => void;
}

export const MyFilmsModal: React.FC<MyFilmsModalProps> = ({
  isOpen,
  onClose,
  stages,
  currentIndex,
  onSelectStage,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'released' | 'upcoming'>('all');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const isUpcomingStage = (stage: StageItem) =>
    stage.id !== 'stage-8' &&
    (stage.stageNumber >= 5 || stage.category?.toLowerCase().includes('upcoming'));

  const releasedCount = stages.filter((s) => !isUpcomingStage(s)).length;
  const upcomingCount = stages.filter((s) => isUpcomingStage(s)).length;

  const filteredStages = stages.filter((stage) => {
    const upcoming = isUpcomingStage(stage);
    if (activeFilter === 'released') return !upcoming;
    if (activeFilter === 'upcoming') return upcoming;
    return true;
  });

  const formatTitle = (title: string) =>
    title
      .toLowerCase()
      .split(' ')
      .map((word) => (word === 'b09' ? 'B09' : word.charAt(0).toUpperCase() + word.slice(1)))
      .join(' ');

  return (
    <div className="fixed inset-0 z-50 bg-[#0a0a0a] text-zinc-100 overflow-y-auto font-sans-clean">
      {/* Simple Sticky Header */}
      <header className="sticky top-0 z-30 bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <span className="text-base sm:text-lg font-semibold tracking-tight text-white whitespace-nowrap">
            Kabir Dhawan
          </span>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm text-zinc-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap"
            aria-label="Close My Films"
          >
            <span>Close</span>
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Portfolio Content */}
      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        {/* Clean Page Heading & Simple Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              My Films
            </h1>
            <p className="text-sm sm:text-base text-zinc-400">
              Selected short films, reels, and upcoming projects.
            </p>
          </div>

          <nav className="flex items-center gap-6 text-sm" aria-label="Filter films">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`pt-2 pb-2.5 -mb-[25px] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                activeFilter === 'all'
                  ? 'border-white text-white font-medium'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              All ({stages.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('released')}
              className={`pt-2 pb-2.5 -mb-[25px] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                activeFilter === 'released'
                  ? 'border-white text-white font-medium'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Released ({releasedCount})
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('upcoming')}
              className={`pt-2 pb-2.5 -mb-[25px] border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                activeFilter === 'upcoming'
                  ? 'border-white text-white font-medium'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              Upcoming ({upcomingCount})
            </button>
          </nav>
        </div>

        {/* Clean Portfolio Grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {filteredStages.map((stage) => {
            const originalIndex = stages.findIndex((s) => s.id === stage.id);
            const isCurrent = originalIndex === currentIndex;
            const upcoming = isUpcomingStage(stage);
            const displayTitle = formatTitle(stage.title);

            return (
              <article
                key={stage.id}
                onClick={() => {
                  onSelectStage(originalIndex);
                  onClose();
                }}
                className="group cursor-pointer flex flex-col"
              >
                {/* Clean 3:4 Poster Frame */}
                <div
                  className={`relative aspect-[3/4] w-full rounded-lg overflow-hidden bg-[#141416] transition-colors duration-200 ${
                    isCurrent
                      ? 'ring-2 ring-white/80'
                      : 'border border-white/10 group-hover:border-white/25'
                  }`}
                >
                  {stage.posterUrl ? (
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
                      alt={displayTitle}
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
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#141416] group-hover:bg-[#19191c] transition-colors duration-200">
                      <span className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
                        {displayTitle}
                      </span>
                      <span className="mt-2 text-xs text-zinc-400">
                        {upcoming ? 'Upcoming' : stage.category}
                      </span>
                    </div>
                  )}
                </div>

                {/* Simple Unboxed Film Info */}
                <div className="mt-3.5 space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h2 className="text-base sm:text-lg font-semibold text-white group-hover:text-zinc-300 transition-colors">
                      {displayTitle}
                    </h2>
                    <span className="text-xs text-zinc-500 tabular-nums shrink-0">
                      {isCurrent ? 'Now viewing' : stage.year}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-400">
                    {stage.role} · {upcoming ? 'Upcoming' : stage.category}
                  </p>

                  {stage.description && (
                    <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed line-clamp-2 pt-0.5">
                      {stage.description}
                    </p>
                  )}

                  {/* Clean Text Links */}
                  <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm">
                    <span className="text-zinc-200 group-hover:text-white underline-offset-4 group-hover:underline">
                      {isCurrent ? 'Viewing' : 'Watch preview'}
                    </span>

                    {stage.youtubeUrl && (
                      <a
                        href={stage.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-0.5 text-zinc-400 hover:text-white transition-colors"
                      >
                        <span>YouTube</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {stage.driveUrl && (
                      <a
                        href={stage.driveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-0.5 text-zinc-400 hover:text-white transition-colors"
                      >
                        <span>Drive</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    {stage.instagramUrl && (
                      <a
                        href={stage.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-0.5 text-zinc-400 hover:text-white transition-colors"
                      >
                        <span>Instagram</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
};
