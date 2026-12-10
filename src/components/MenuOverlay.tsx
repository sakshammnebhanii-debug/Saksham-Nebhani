import React from 'react';
import { X, Film, User, Mail, Video, ArrowRight, Instagram, Youtube, Linkedin } from 'lucide-react';
import { PortfolioConfig, StageItem } from '../types/portfolio';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  config: PortfolioConfig;
  stages: StageItem[];
  onSelectStage: (stageIndex: number) => void;
  onOpenVideoConfig: () => void;
  onOpenAbout: () => void;
  onOpenProcess?: () => void;
}

export const MenuOverlay: React.FC<MenuOverlayProps> = ({
  isOpen,
  onClose,
  config,
  stages,
  onSelectStage,
  onOpenVideoConfig,
  onOpenAbout,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-2xl animate-fade-in text-white select-none">
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2 rounded-full border border-white/20 hover:border-white text-zinc-400 hover:text-white transition-colors cursor-pointer"
        aria-label="Close menu"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="w-full max-w-3xl flex flex-col items-center justify-center text-center space-y-8">
        {/* Brand & Subtitle */}
        <div className="space-y-2">
          <p className="text-xs uppercase font-mono tracking-widest text-zinc-400">Navigation</p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{config.creatorName}</h2>
          <p className="text-sm text-zinc-400">{config.tagline}</p>
        </div>

        {/* Primary Menu Options */}
        <div className="flex flex-col items-center gap-4 w-full max-w-sm">
          <button
            onClick={() => {
              onClose();
              onOpenAbout();
            }}
            className="w-full py-3.5 px-6 rounded-full border border-white/20 hover:border-white bg-white/5 hover:bg-white/15 text-sm uppercase tracking-widest font-medium transition-all duration-200 flex items-center justify-between group cursor-pointer"
          >
            <span>About & Resume</span>
            <User className="w-4 h-4 text-zinc-400 group-hover:text-white transition-colors" />
          </button>

          <button
            onClick={() => {
              onClose();
              onOpenVideoConfig();
            }}
            className="w-full py-3.5 px-6 rounded-full border border-amber-400/40 hover:border-amber-400 bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 text-sm uppercase tracking-widest font-medium transition-all duration-200 flex items-center justify-between group cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Video className="w-4 h-4 text-amber-300" />
              Configure Stage Videos
            </span>
            <ArrowRight className="w-4 h-4 text-amber-300" />
          </button>
        </div>

        {/* Quick Stage Jump Links */}
        <div className="pt-4 border-t border-zinc-800/80 w-full max-w-lg">
          <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 block mb-3">
            Quick Jump to Stage
          </span>
          <div className="flex flex-wrap justify-center gap-2">
            {stages.map((stage, idx) => (
              <button
                key={stage.id}
                onClick={() => {
                  onSelectStage(idx);
                  onClose();
                }}
                className="px-3.5 py-1.5 rounded-full border border-zinc-800 hover:border-zinc-500 bg-zinc-900/60 hover:bg-zinc-800 text-xs font-mono text-zinc-300 hover:text-white transition-all cursor-pointer"
              >
                0{stage.stageNumber} {stage.title}
              </button>
            ))}
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4 text-zinc-400 pt-2">
          {config.socials.instagram && (
            <a
              href={config.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:text-white transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          )}
          {config.socials.youtube && (
            <a
              href={config.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:text-white transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="w-5 h-5" />
            </a>
          )}
          {config.socials.linkedin && (
            <a
              href={config.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          )}
          <a
            href={`mailto:${config.email}`}
            className="p-2 hover:text-white transition-colors"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </div>
  );
};
