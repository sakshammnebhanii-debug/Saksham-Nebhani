import React from 'react';
import { X, Film, User, Sparkles, Mail, Video, ArrowRight, Instagram, Youtube, Linkedin, Play, Camera } from 'lucide-react';
import { PortfolioConfig, StageItem } from '../types/portfolio';

interface MasterGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: PortfolioConfig;
  stages: StageItem[];
  currentIndex: number;
  onSelectStage: (index: number) => void;
  onOpenAbout: () => void;
  onOpenProcess?: () => void;
  onOpenVideoConfig: () => void;
  showFilmGrain?: boolean;
  onToggleFilmGrain?: () => void;
  onReplayIntro?: () => void;
}

export const MasterGuideModal: React.FC<MasterGuideModalProps> = ({
  isOpen,
  onClose,
  config,
  stages,
  currentIndex,
  onSelectStage,
  onOpenAbout,
  onOpenProcess,
  onOpenVideoConfig,
  showFilmGrain = false,
  onToggleFilmGrain,
  onReplayIntro,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-xl animate-fade-in text-white select-none">
      {/* Sleek, Compact HUD Panel */}
      <div className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto bg-zinc-950/95 border border-zinc-800/90 rounded-xl shadow-2xl p-4 sm:p-5">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-zinc-850">
          <div className="flex items-center gap-2">
            <Camera className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-cyan-300">
              Cinema Index // Stages
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 1. Compact Films List (Stage Selector) */}
        <div className="mt-3.5 space-y-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
            Select Stage to Switch Video & Focus:
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {stages.map((stage, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={stage.id}
                  onClick={() => {
                    onSelectStage(idx);
                    onClose();
                  }}
                  className={`group flex items-center gap-2.5 p-2 rounded-lg border text-left transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'border-cyan-400/80 bg-zinc-900 shadow-md ring-1 ring-cyan-400/30'
                      : 'border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-850'
                  }`}
                >
                  {/* Micro Thumbnail */}
                  <div className="relative w-12 h-12 rounded overflow-hidden flex-shrink-0 bg-black">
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
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <Play className="w-3 h-3 text-white fill-current opacity-80" />
                    </div>
                  </div>

                  {/* Micro Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between text-[9px] font-mono text-zinc-400">
                      <span>FR 0{stage.stageNumber}</span>
                      <span>{stage.year}</span>
                    </div>
                    <p className="text-xs font-semibold text-white truncate group-hover:text-cyan-200 transition-colors">
                      {stage.title}
                    </p>
                    <p className="text-[10px] text-zinc-400 truncate">{stage.category}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Compact Quick Nav Links */}
        <div className="mt-3.5 pt-3 border-t border-zinc-850 grid grid-cols-2 gap-2">
          <button
            onClick={() => {
              onClose();
              onOpenAbout();
            }}
            className="flex flex-col items-center justify-center p-2 rounded-lg border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-800 hover:border-zinc-700 text-center transition-all cursor-pointer group"
          >
            <User className="w-3.5 h-3.5 text-zinc-400 group-hover:text-white transition-colors mb-1" />
            <span className="text-[11px] font-medium text-white truncate w-full">About</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenVideoConfig();
            }}
            className="flex flex-col items-center justify-center p-2 rounded-lg border border-cyan-500/30 bg-cyan-950/20 hover:bg-cyan-900/30 hover:border-cyan-400 text-center transition-all cursor-pointer group"
          >
            <Video className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform mb-1" />
            <span className="text-[11px] font-medium text-cyan-200 truncate w-full">Videos</span>
          </button>
        </div>

        {/* 3. 35mm Film Grain Texture Setting */}
        <div className="mt-3 pt-2.5 border-t border-zinc-850 flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <Film className="w-3.5 h-3.5 text-zinc-400" />
            <span className="text-xs text-zinc-300">35mm Film Grain Texture</span>
          </div>
          {onToggleFilmGrain && (
            <button
              type="button"
              onClick={onToggleFilmGrain}
              className={`px-3 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase border transition-all cursor-pointer ${
                showFilmGrain
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-[0_0_10px_rgba(251,191,36,0.2)]'
                  : 'bg-zinc-850 border-zinc-700 text-zinc-400 hover:text-white'
              }`}
            >
              {showFilmGrain ? 'ENABLED' : 'DISABLED'}
            </button>
          )}
        </div>

        {/* 4. Cinematic Intro Transformation Replay */}
        {onReplayIntro && (
          <div className="mt-2.5 pt-2 border-t border-zinc-850 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-xs text-zinc-300">Cinematic Intro Transition</span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onReplayIntro();
              }}
              className="px-3 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase border border-cyan-500/40 bg-cyan-950/30 text-cyan-300 hover:bg-cyan-900/50 hover:border-cyan-400 transition-all cursor-pointer"
            >
              REPLAY
            </button>
          </div>
        )}

        {/* 4. Compact Footer */}
        <div className="mt-3 pt-2.5 border-t border-zinc-850 flex items-center justify-between text-[11px] text-zinc-400">
          <div className="flex items-center gap-3">
            {config.socials.instagram && (
              <a
                href={config.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                title="Instagram"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            )}
            {config.socials.youtube && (
              <a
                href={config.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                title="YouTube"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
            )}
            {config.socials.linkedin && (
              <a
                href={config.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <a
            href={`mailto:${config.email}`}
            className="hover:text-white font-mono text-[10px] text-zinc-400 transition-colors truncate max-w-[200px]"
          >
            {config.email}
          </a>
        </div>
      </div>
    </div>
  );
};
