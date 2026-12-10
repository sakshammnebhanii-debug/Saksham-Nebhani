import React, { useState, useRef, useEffect } from 'react';
import { StageItem } from '../types/portfolio';

interface BackgroundVideoProps {
  currentStage: StageItem;
  stages: StageItem[];
  isMuted: boolean;
  onToggleMute: () => void;
}

export const BackgroundVideo: React.FC<BackgroundVideoProps> = ({
  currentStage,
  isMuted,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    setVideoError(false);
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {
        // Autoplay may be restricted before user interaction
      });
    }
  }, [currentStage.videoUrl]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-black select-none pointer-events-none">
      {/* Background Video element */}
      {!videoError && currentStage.videoUrl ? (
        <video
          ref={videoRef}
          key={currentStage.id}
          className="absolute inset-0 w-full h-full object-cover scale-105 filter brightness-[0.72] contrast-[1.08] transition-opacity duration-1000"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          poster={currentStage.posterUrl}
          onError={() => setVideoError(true)}
        >
          <source src={currentStage.videoUrl} type="video/mp4" />
        </video>
      ) : currentStage.posterUrl ? (
        <div
          className="absolute inset-0 bg-cover bg-center scale-105 filter brightness-[0.7] contrast-[1.05] transition-all duration-1000"
          style={{ backgroundImage: `url(${currentStage.posterUrl})` }}
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900 to-black" />
      )}

      {/* Cinematic Vignette & Atmospheric Shadows */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/75 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.85)_100%)] pointer-events-none" />
    </div>
  );
};
