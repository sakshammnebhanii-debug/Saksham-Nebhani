import React from 'react';
import { X, Camera, Film, Layers, Sliders, ExternalLink } from 'lucide-react';
import { StageItem } from '../types/portfolio';

interface ProjectDetailModalProps {
  stage: StageItem | null;
  onClose: () => void;
  onOpenVideoConfig: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  stage,
  onClose,
  onOpenVideoConfig,
}) => {
  if (!stage) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl p-6 sm:p-8 text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full border border-white/20 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Metadata */}
        <div className="space-y-2">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-zinc-400">
            <span>Stage {stage.stageNumber.toString().padStart(2, '0')}</span>
            <span>·</span>
            <span>{stage.category}</span>
            <span>·</span>
            <span>{stage.year}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            {stage.title}
          </h1>
          <p className="text-sm sm:text-base text-zinc-300">{stage.subtitle}</p>
        </div>

        {/* Video Player Preview */}
        <div className="mt-6 relative w-full aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-black">
          <video
            src={stage.videoUrl}
            controls
            autoPlay
            loop
            muted
            className="w-full h-full object-cover"
            poster={stage.posterUrl}
          />
        </div>

        {/* Description & Technical Breakdown */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-zinc-800/80">
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xs uppercase font-mono tracking-wider text-zinc-400">
              Creative Narrative & Vision
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-light">
              {stage.description}
            </p>
            <p className="text-xs text-zinc-400">
              Role: <strong className="text-zinc-200">{stage.role}</strong>
            </p>
          </div>

          <div className="space-y-4 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
            <h3 className="text-xs uppercase font-mono tracking-wider text-zinc-400 flex items-center gap-2">
              <Camera className="w-3.5 h-3.5" />
              Production Details
            </h3>

            <div className="space-y-2.5 text-xs">
              {stage.credits?.camera && (
                <div>
                  <span className="text-zinc-400 block text-[11px]">Camera Package</span>
                  <span className="text-white font-medium">{stage.credits.camera}</span>
                </div>
              )}
              {stage.credits?.edit && (
                <div>
                  <span className="text-zinc-400 block text-[11px]">Editorial Workflow</span>
                  <span className="text-white font-medium">{stage.credits.edit}</span>
                </div>
              )}
              {stage.credits?.color && (
                <div>
                  <span className="text-zinc-400 block text-[11px]">Color Pipeline</span>
                  <span className="text-white font-medium">{stage.credits.color}</span>
                </div>
              )}
              {stage.credits?.sound && (
                <div>
                  <span className="text-zinc-400 block text-[11px]">Acoustic & Sound</span>
                  <span className="text-white font-medium">{stage.credits.sound}</span>
                </div>
              )}
            </div>

            {stage.youtubeUrl ? (
              <a
                href={stage.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full py-2.5 px-3 bg-red-600 hover:bg-red-500 text-xs font-bold text-white rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg"
              >
                <span>Watch Full Film on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : stage.driveUrl ? (
              <a
                href={stage.driveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full py-2.5 px-3 bg-amber-500 hover:bg-amber-400 text-xs font-bold text-black rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg"
              >
                <span>Watch Full Video on Google Drive</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : null}

            {stage.instagramUrl && (
              <a
                href={stage.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 w-full py-2.5 px-3 bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:brightness-110 text-xs font-bold text-white rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
              >
                <span>Explore on Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
