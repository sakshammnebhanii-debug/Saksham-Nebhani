import React, { useState } from 'react';
import { X, Upload, Link2, Check, Video, RefreshCw } from 'lucide-react';
import { StageItem } from '../types/portfolio';

interface VideoManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  stages: StageItem[];
  currentStageId: string;
  onSelectStage: (id: string) => void;
  onUpdateStageVideo: (stageId: string, newVideoUrl: string) => void;
  onUpdateStagePoster?: (stageId: string, newPosterUrl: string) => void;
}

export const VideoManagerModal: React.FC<VideoManagerModalProps> = ({
  isOpen,
  onClose,
  stages,
  currentStageId,
  onSelectStage,
  onUpdateStageVideo,
}) => {
  const [selectedStageId, setSelectedStageId] = useState<string>(currentStageId);
  const [inputUrl, setInputUrl] = useState<string>('');

  if (!isOpen) return null;

  const activeStage = stages.find((s) => s.id === selectedStageId) || stages[0];

  const handleVideoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const localUrl = URL.createObjectURL(file);
      onUpdateStageVideo(selectedStageId, localUrl);
      onSelectStage(selectedStageId);
      setInputUrl('');
    }
  };

  const handleApplyVideoUrl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;
    onUpdateStageVideo(selectedStageId, inputUrl.trim());
    onSelectStage(selectedStageId);
    setInputUrl('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fade-in select-none">
      <div className="relative w-full max-w-xl bg-zinc-950 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl p-5 text-zinc-100">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <Video className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-semibold tracking-wider uppercase font-mono">
              Stage Media Manager
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Stage Selection */}
        <div className="mt-4">
          <label className="text-[11px] uppercase tracking-wider text-zinc-400 block mb-1.5 font-mono">
            Select Stage to Edit Media:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {stages.map((stage) => {
              const isSelected = stage.id === selectedStageId;
              return (
                <button
                  key={stage.id}
                  onClick={() => {
                    setSelectedStageId(stage.id);
                    onSelectStage(stage.id);
                  }}
                  className={`flex flex-col items-start p-2 rounded-lg border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-cyan-400/80 bg-zinc-850 text-white'
                      : 'border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <span className="text-[9px] uppercase font-mono text-cyan-300">
                    Stage 0{stage.stageNumber}
                  </span>
                  <span className="text-xs font-semibold truncate w-full mt-0.5">{stage.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Background Video Settings Section */}
        <div className="mt-5 bg-zinc-900/70 border border-zinc-800 rounded-lg p-3.5 space-y-3">
          <div className="text-xs text-zinc-400">
            Active Video for <strong className="text-white">{activeStage.title}</strong>:
            <p className="font-mono text-[10px] text-zinc-500 truncate mt-0.5">
              {activeStage.videoUrl}
            </p>
          </div>

          {/* Video URL Form */}
          <form onSubmit={handleApplyVideoUrl} className="space-y-1.5">
            <label className="text-[11px] text-zinc-300 flex items-center gap-1.5">
              <Link2 className="w-3 h-3 text-cyan-400" />
              Paste Online Video URL (MP4 / WebM):
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="https://domain.com/video.mp4"
                className="flex-1 bg-black border border-zinc-700 rounded px-2.5 py-1.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                disabled={!inputUrl.trim()}
                className="px-3 py-1.5 bg-cyan-400 text-black font-bold text-xs rounded hover:bg-cyan-300 transition-colors disabled:opacity-40 cursor-pointer"
              >
                Apply
              </button>
            </div>
          </form>

          <div className="flex items-center gap-2 text-zinc-600 text-[10px] font-mono">
            <div className="flex-1 h-px bg-zinc-800" />
            <span>OR UPLOAD LOCAL FILE</span>
            <div className="flex-1 h-px bg-zinc-800" />
          </div>

          {/* Video Local File Upload */}
          <label className="flex items-center justify-center gap-2 p-2.5 rounded border border-dashed border-zinc-700 hover:border-cyan-400/60 bg-black/40 hover:bg-zinc-900 cursor-pointer text-xs text-zinc-300 transition-colors">
            <Upload className="w-3.5 h-3.5 text-cyan-400" />
            <span>Upload Video from Device</span>
            <input
              type="file"
              accept="video/mp4,video/webm,video/quicktime"
              onChange={handleVideoFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>
    </div>
  );
};
