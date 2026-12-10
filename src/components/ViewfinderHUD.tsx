import React from 'react';
import { Camera, Eye, EyeOff, Radio } from 'lucide-react';
import { StageItem } from '../types/portfolio';

interface ViewfinderHUDProps {
  isVisible: boolean;
  onToggle: () => void;
  currentStage: StageItem;
  currentTimecode: string;
}

export const ViewfinderHUD: React.FC<ViewfinderHUDProps> = ({
  isVisible,
  onToggle,
  currentStage,
  currentTimecode,
}) => {
  if (!isVisible) {
    return (
      <button
        onClick={onToggle}
        className="fixed top-24 right-6 sm:right-10 z-30 flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 bg-black/50 hover:bg-white/10 hover:border-white text-zinc-300 hover:text-white backdrop-blur-md text-[11px] font-mono uppercase tracking-wider transition-all cursor-pointer select-none"
        title="Show Cinema Viewfinder HUD"
      >
        <Eye className="w-3.5 h-3.5 text-zinc-400" />
        <span>Viewfinder HUD: Off</span>
      </button>
    );
  }

  const cameraSpecs = currentStage.credits?.camera || 'ARRI ALEXA 35 · Cine Prime';

  return (
    <div className="fixed inset-0 pointer-events-none z-20 select-none overflow-hidden text-amber-100/80 font-mono text-[11px] tracking-widest">
      {/* HUD Quick Toggle Button (clickable) */}
      <div className="pointer-events-auto absolute top-24 right-6 sm:right-10 z-30">
        <button
          onClick={onToggle}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber-400/50 bg-black/60 hover:bg-black/80 text-amber-200 backdrop-blur-md text-[11px] font-mono uppercase tracking-wider transition-all cursor-pointer"
          title="Hide Cinema Viewfinder HUD"
        >
          <EyeOff className="w-3.5 h-3.5 text-amber-300" />
          <span>Viewfinder HUD: On</span>
        </button>
      </div>

      {/* 2.39:1 Cinemascope Framing Guides */}
      <div className="absolute inset-x-8 sm:inset-x-16 inset-y-16 sm:inset-y-20 border border-white/15 rounded-sm">
        {/* Corner framing brackets */}
        <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-amber-400/70" />
        <div className="absolute -top-1 -right-1 w-6 h-6 border-t-2 border-r-2 border-amber-400/70" />
        <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-2 border-l-2 border-amber-400/70" />
        <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-amber-400/70" />

        {/* Center Crosshair */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center">
          <div className="w-8 h-px bg-white/25" />
          <div className="h-8 w-px bg-white/25 -ml-4" />
          <div className="w-1.5 h-1.5 rounded-full border border-amber-400/60" />
        </div>
      </div>

      {/* Top HUD Telemetry Row */}
      <div className="absolute top-16 sm:top-20 left-10 sm:left-20 right-10 sm:right-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-4">
          {/* Pulsing REC indicator */}
          <div className="flex items-center gap-2 bg-red-950/40 border border-red-500/40 px-2 py-0.5 rounded">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span className="text-red-400 font-bold text-[10px]">REC</span>
          </div>
          <span className="text-white/80">TC {currentTimecode}</span>
          <span className="text-zinc-400">24.000 FPS</span>
        </div>

        <div className="hidden sm:flex items-center gap-4 text-white/70">
          <span>SHUTTER 180.0°</span>
          <span>·</span>
          <span>ISO 800</span>
          <span>·</span>
          <span>5600K +0.2CC</span>
        </div>
      </div>

      {/* Bottom HUD Telemetry Row */}
      <div className="absolute bottom-28 sm:bottom-32 left-10 sm:left-20 right-10 sm:right-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-3">
          <Camera className="w-3.5 h-3.5 text-amber-400/80" />
          <span className="text-white/90 font-medium truncate max-w-[280px]">
            {cameraSpecs}
          </span>
        </div>

        {/* Live Audio Level Meter Emulation */}
        <div className="hidden sm:flex items-center gap-2">
          <span className="text-[10px] text-zinc-400">CH1/2</span>
          <div className="flex gap-0.5 items-center">
            <div className="w-1 h-3 bg-emerald-500/70" />
            <div className="w-1 h-3.5 bg-emerald-500/70" />
            <div className="w-1 h-2.5 bg-emerald-500/70" />
            <div className="w-1 h-4 bg-emerald-500/70" />
            <div className="w-1 h-3 bg-emerald-500/70" />
            <div className="w-1 h-4 bg-amber-400/80" />
            <div className="w-1 h-2 bg-zinc-700" />
          </div>
          <span className="text-[10px] text-zinc-400">-12 dB</span>
        </div>
      </div>
    </div>
  );
};
