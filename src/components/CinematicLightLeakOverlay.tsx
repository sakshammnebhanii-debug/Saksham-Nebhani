import React from 'react';

export const CinematicLightLeakOverlay: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-10 overflow-hidden select-none mix-blend-screen"
      aria-hidden="true"
    >
      {/* 1. Top-Right Anamorphic Amber / Gold Light Leak Pulse */}
      <div className="absolute -top-32 -right-32 w-[480px] h-[480px] sm:w-[620px] sm:h-[620px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(255,180,70,0.55)_0%,_rgba(255,110,40,0.3)_35%,_rgba(220,60,30,0.12)_60%,_transparent_75%)] blur-3xl animate-light-leak-tr will-change-transform" />

      {/* 2. Bottom-Left Cyan / Platinum Film Edge Bleed */}
      <div className="absolute -bottom-40 -left-40 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(255,220,150,0.45)_0%,_rgba(56,189,248,0.22)_40%,_rgba(30,120,200,0.08)_65%,_transparent_75%)] blur-3xl animate-light-leak-bl will-change-transform" />

      {/* 3. Top-Left Delicate Kodak Warm Haze */}
      <div className="absolute -top-28 -left-28 w-[380px] h-[380px] sm:w-[480px] sm:h-[480px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(255,200,100,0.4)_0%,_rgba(240,120,50,0.18)_45%,_transparent_70%)] blur-3xl animate-light-leak-tl will-change-transform" />

      {/* 4. Peripheral Edge Anamorphic Streak Line across top edge */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400/25 to-transparent blur-[1px] opacity-75" />

      {/* 5. Peripheral Edge Anamorphic Streak Line across bottom edge */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent blur-[1px] opacity-60" />
    </div>
  );
};
