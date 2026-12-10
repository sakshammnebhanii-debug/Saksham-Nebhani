import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { initialConfig, initialStages } from './data/stages';
import { StageItem } from './types/portfolio';
import { BackgroundVideo } from './components/BackgroundVideo';
import { FuturisticSquarePortal } from './components/FuturisticSquarePortal';
import { CenterBottomNavigator } from './components/CenterBottomNavigator';
import { MasterGuideModal } from './components/MasterGuideModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { AboutModal } from './components/AboutModal';
import { VideoManagerModal } from './components/VideoManagerModal';
import { CameraOvalMenu } from './components/CameraOvalMenu';
import { CollaborationModal } from './components/CollaborationModal';
import { MyFilmsModal } from './components/MyFilmsModal';
import { CinematicLightLeakOverlay } from './components/CinematicLightLeakOverlay';
import { CinematicLetterboxOverlay } from './components/CinematicLetterboxOverlay';
import { StaticFilmGrainOverlay } from './components/StaticFilmGrainOverlay';
import { StageEdgePeek } from './components/StageEdgePeek';
import { CinematicIntroTransformation } from './components/CinematicIntroTransformation';
import { playLensZoomSound } from './utils/audio';
import { soundscape } from './utils/ambientSoundscape';
import {
  saveStoredVideo,
  getStoredVideoUrl,
  getStoredPosterUrl,
  getStoredPosterBlob,
} from './utils/videoStorage';

export default function App() {
  const [stages, setStages] = useState<StageItem[]>(initialStages);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [config] = useState(initialConfig);
  const [isMuted, setIsMuted] = useState(true);

  // Modals state
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isVideoManagerOpen, setIsVideoManagerOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isCameraMenuOpen, setIsCameraMenuOpen] = useState(false);
  const [isCollaborationOpen, setIsCollaborationOpen] = useState(false);
  const [isMyFilmsOpen, setIsMyFilmsOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<StageItem | null>(null);

  const [isIntroActive, setIsIntroActive] = useState(true);
  const [showFilmGrain, setShowFilmGrain] = useState(false);

  // Camera shake & letterbox states triggered on stage transitions
  const [isCameraShaking, setIsCameraShaking] = useState(false);
  const [isLetterboxActive, setIsLetterboxActive] = useState(false);
  const prevIndexRef = useRef(currentIndex);

  const currentStage = stages[currentIndex] || stages[0];
  const prevIndex = (currentIndex - 1 + stages.length) % stages.length;
  const prevStage = stages[prevIndex] || stages[0];
  const nextIndex = (currentIndex + 1) % stages.length;
  const nextStage = stages[nextIndex] || stages[0];
  const isUpcoming = currentStage.stageNumber >= 5 || currentStage.category?.toLowerCase().includes('upcoming');

  // Trigger camera shake and cinematic letterbox squeeze on stage transition
  useEffect(() => {
    if (prevIndexRef.current !== currentIndex) {
      prevIndexRef.current = currentIndex;
      setIsCameraShaking(true);
      setIsLetterboxActive(true);

      const shakeTimer = setTimeout(() => {
        setIsCameraShaking(false);
      }, 460);

      const letterboxTimer = setTimeout(() => {
        setIsLetterboxActive(false);
      }, 820);

      return () => {
        clearTimeout(shakeTimer);
        clearTimeout(letterboxTimer);
      };
    }
  }, [currentIndex]);

  const handleIntroComplete = () => {
    setIsIntroActive(false);
  };

  const handleReplayIntro = () => {
    setIsIntroActive(true);
    playLensZoomSound(isMuted);
  };

  // Load custom posters and synchronize them across all platforms (desktop & mobile)
  useEffect(() => {
    // 1. Check local IndexedDB on this browser, load posters and sync to server if found
    stages.forEach((stage) => {
      // WAQT (stage-4) is permanently fixed to the official poster and must not be overridden
      if (stage.id === 'stage-4') return;

      getStoredPosterUrl(stage.id).then((savedPoster) => {
        if (savedPoster) {
          handleUpdateStagePoster(stage.id, savedPoster);
        }
      });

      getStoredPosterBlob(stage.id).then((blob) => {
        if (blob) {
          const reader = new FileReader();
          reader.onload = () => {
            const base64 = reader.result as string;
            if (base64 && base64.startsWith('data:image')) {
              fetch('/api/sync-poster', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ stageId: stage.id, poster: base64 }),
              }).catch(() => {});
            }
          };
          reader.readAsDataURL(blob);
        }
      });
    });

    // 2. Fetch server-synchronized posters so all devices and platforms (phones/tablets/desktops) stay identical
    fetch(`/saved_posters.json?t=${Date.now()}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((postersMap) => {
        if (postersMap && typeof postersMap === 'object') {
          Object.entries(postersMap).forEach(([stageId, posterUrl]) => {
            if (typeof posterUrl === 'string' && posterUrl) {
              handleUpdateStagePoster(stageId, posterUrl);
            }
          });
        }
      })
      .catch(() => {});
  }, []);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundscape.setMuted(nextMuted);
    if (!nextMuted) {
      soundscape.setStage(currentIndex);
    }
  };

  const handleUpdateStageVideo = (_stageId: string, _newVideoUrl: string) => {
    // All background videos are permanently finalized in the codebase
  };

  const handleUpdateStagePoster = (stageId: string, newPosterUrl: string) => {
    setStages((prev) =>
      prev.map((s) => (s.id === stageId ? { ...s, posterUrl: newPosterUrl } : s))
    );
  };

  const handleSelectStageById = (stageId: string) => {
    const idx = stages.findIndex((s) => s.id === stageId);
    if (idx !== -1 && idx !== currentIndex) {
      playLensZoomSound(isMuted);
      setCurrentIndex(idx);
      soundscape.setStage(idx);
    }
  };

  const handleSelectIndex = (idx: number) => {
    if (idx !== currentIndex) {
      playLensZoomSound(isMuted);
      setCurrentIndex(idx);
      soundscape.setStage(idx);
    }
  };

  const handlePrev = () => {
    playLensZoomSound(isMuted);
    const newIdx = (currentIndex - 1 + stages.length) % stages.length;
    setCurrentIndex(newIdx);
    soundscape.setStage(newIdx);
  };

  const handleNext = () => {
    playLensZoomSound(isMuted);
    const newIdx = (currentIndex + 1) % stages.length;
    setCurrentIndex(newIdx);
    soundscape.setStage(newIdx);
  };

  // Touch gesture support: swipe left/right to change slides
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;

    // Detect intentional horizontal swipe (min 45px distance and predominantly horizontal)
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 45) {
      if (deltaX > 0) {
        handlePrev(); // Swipe right -> Previous slide
      } else {
        handleNext(); // Swipe left -> Next slide
      }
    }
    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-screen h-screen overflow-hidden text-white font-sans flex flex-col justify-between select-none touch-manipulation"
    >
      {/* 1. Cinematic Background Video Engine (Playing at z-0) */}
      <BackgroundVideo
        currentStage={currentStage}
        stages={stages}
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
      />

      {/* Subtle 35mm Edge Light Leak Overlay */}
      <CinematicLightLeakOverlay />

      {/* Cinematic Anamorphic Letterbox Bars on Stage Transitions */}
      <CinematicLetterboxOverlay isActive={isLetterboxActive} />

      {/* Full-screen 35mm Static Film Grain Texture Overlay */}
      <StaticFilmGrainOverlay isVisible={showFilmGrain} />

      {/* 2. Top Bar */}
      <header
        style={{
          opacity: isIntroActive ? 0 : 1,
          transform: isIntroActive ? 'translateY(-14px)' : 'translateY(0px)',
          transition:
            'opacity 1.0s cubic-bezier(0.16, 1, 0.3, 1), transform 1.0s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-6 sm:px-12 pt-6 sm:pt-8 pointer-events-none"
      >
        <button
          onClick={() => setIsAboutOpen(true)}
          className="pointer-events-auto text-left group cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444] animate-pulse" />
            <span className="text-sm sm:text-base font-bold tracking-[0.2em] uppercase text-white group-hover:text-red-400 transition-colors drop-shadow">
              {config.creatorName}
            </span>
          </div>
        </button>

        {/* Center Top: Submerged UPCOMING Watermark for upcoming stages (except new film stage-8) */}
        {currentStage.id !== 'stage-8' && (currentStage.stageNumber >= 5 || currentStage.category?.toLowerCase().includes('upcoming')) && (
          <div className="absolute left-1/2 -translate-x-1/2 top-7 sm:top-9 pointer-events-none flex flex-col items-center justify-center transition-all duration-700 animate-fade-in z-20">
            {/* Atmospheric ambient submerged glow */}
            <div className="absolute -inset-x-12 -inset-y-6 bg-yellow-400/15 blur-2xl rounded-full pointer-events-none mix-blend-screen" />

            {/* Submerged blurred typography merged with video */}
            <div className="relative flex items-center justify-center">
              <span className="text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-[0.35em] sm:tracking-[0.45em] text-yellow-400/90 filter blur-[0.6px] mix-blend-screen drop-shadow-[0_0_20px_rgba(250,204,21,0.65)] drop-shadow-[0_0_45px_rgba(234,179,8,0.4)] drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] select-none">
                UPCOMING
              </span>
            </div>

            {/* Subtle optical telemetry line */}
            <div className="w-24 sm:w-32 h-[1px] bg-gradient-to-r from-transparent via-yellow-400/50 to-transparent blur-[0.5px] mt-1.5" />
          </div>
        )}
      </header>

      {/* 4. Center Screen: Main Wrapper with Rack-Focus Entrance & Projector Camera Shake */}
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        style={{
          filter: isIntroActive ? 'blur(20px) brightness(0.68)' : 'blur(0px) brightness(1)',
          transform: isIntroActive ? 'scale(1.08)' : 'scale(1)',
          transition:
            'filter 1.4s cubic-bezier(0.16, 1, 0.3, 1), transform 1.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className={`flex-1 flex items-center justify-center relative z-20 pt-6 pb-28 will-change-transform ${
          isCameraShaking ? 'animate-projector-shake' : ''
        }`}
      >
        <AnimatePresence mode="wait">
          {!isUpcoming ? (
            <motion.div
              key={`stage-portal-${currentStage.id}`}
              initial={{ opacity: 0, scale: 0.88, y: 28, filter: 'blur(14px)' }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex items-center justify-center"
            >
              <FuturisticSquarePortal
                currentStage={currentStage}
                onExploreFilm={(stage) => setSelectedProject(stage)}
                onPrev={handlePrev}
                onNext={handleNext}
              />
            </motion.div>
          ) : currentStage.instagramUrl ? (
            <motion.div
              key={`stage-explore-${currentStage.id}`}
              initial={{ opacity: 0, scale: 0.88, y: 18, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.94, filter: 'blur(8px)' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center justify-center gap-4 z-20 pointer-events-auto select-none"
            >
              {/* Short Explore icon button linking directly to Instagram */}
              <a
                href={currentStage.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center gap-3 px-6 py-3 rounded-full bg-black/75 hover:bg-black/90 backdrop-blur-2xl border border-white/25 hover:border-white/70 shadow-[0_12px_40px_rgba(0,0,0,0.85),0_0_25px_rgba(255,255,255,0.12)] hover:shadow-[0_12px_50px_rgba(0,0,0,0.95),0_0_35px_rgba(236,72,153,0.4)] transition-all duration-300 transform hover:scale-106 active:scale-95 cursor-pointer touch-manipulation"
                title="Explore on Instagram"
              >
                {/* Ambient Instagram gradient ring on hover */}
                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 opacity-0 group-hover:opacity-60 blur-md transition-opacity duration-300 pointer-events-none" />

                {/* Short Instagram icon badge */}
                <span className="relative flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shadow-md">
                  <Instagram className="w-4 h-4 text-white" />
                </span>

                {/* Explore text label */}
                <span className="relative text-xs sm:text-sm font-cinema font-bold tracking-[0.28em] uppercase text-white group-hover:text-pink-100 transition-colors drop-shadow">
                  EXPLORE
                </span>

                {/* Direct link arrow */}
                <ArrowUpRight className="relative w-4 h-4 text-white/70 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
              </a>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.main>

      {/* 5. Left & Right Screen Edge Peeks (1/4 Thumbnail slices without text or arrow icons) */}
      <div
        style={{
          opacity: isIntroActive ? 0 : 1,
          transform: isIntroActive ? 'translateY(16px)' : 'translateY(0px)',
          transition:
            'opacity 1.0s cubic-bezier(0.16, 1, 0.3, 1), transform 1.0s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="contents pointer-events-auto"
      >
        <StageEdgePeek
          stage={prevStage}
          direction="left"
          onClick={handlePrev}
        />

        <StageEdgePeek
          stage={nextStage}
          direction="right"
          onClick={handleNext}
        />

        {/* 6. Center Bottom: Futuristic Orbital Navigator */}
        <CenterBottomNavigator
          stages={stages}
          currentIndex={currentIndex}
          onSelectIndex={handleSelectIndex}
          onOpenGuide={() => setIsCameraMenuOpen((prev) => !prev)}
          isMenuOpen={isCameraMenuOpen}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />
      </div>

      {/* 7. Oval Menu in Light Grey Colour (ABOUT · BRANDS I'VE WORKED WITH · MY FILMS) */}
      <CameraOvalMenu
        isOpen={isCameraMenuOpen}
        onClose={() => setIsCameraMenuOpen(false)}
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenCollaboration={() => setIsCollaborationOpen(true)}
        onOpenMyFilms={() => setIsMyFilmsOpen(true)}
      />

      {/* 8. Modals & Overlays */}

      <CollaborationModal
        isOpen={isCollaborationOpen}
        onClose={() => setIsCollaborationOpen(false)}
        config={config}
      />

      <MyFilmsModal
        isOpen={isMyFilmsOpen}
        onClose={() => setIsMyFilmsOpen(false)}
        stages={stages}
        currentIndex={currentIndex}
        onSelectStage={handleSelectIndex}
      />

      <MasterGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        config={config}
        stages={stages}
        currentIndex={currentIndex}
        onSelectStage={handleSelectIndex}
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenVideoConfig={() => setIsVideoManagerOpen(true)}
        showFilmGrain={showFilmGrain}
        onToggleFilmGrain={() => setShowFilmGrain((prev) => !prev)}
        onReplayIntro={handleReplayIntro}
      />

      <VideoManagerModal
        isOpen={isVideoManagerOpen}
        onClose={() => setIsVideoManagerOpen(false)}
        stages={stages}
        currentStageId={currentStage.id}
        onSelectStage={handleSelectStageById}
        onUpdateStageVideo={handleUpdateStageVideo}
        onUpdateStagePoster={handleUpdateStagePoster}
      />

      <ProjectDetailModal
        stage={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenVideoConfig={() => setIsVideoManagerOpen(true)}
      />

      <AboutModal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        config={config}
      />

      {/* 9. Cinematic Intro Transformation: Anamorphic Shutter & Optical Rack-Focus Reveal */}
      {isIntroActive && (
        <CinematicIntroTransformation
          onComplete={handleIntroComplete}
          creatorName={config.creatorName}
        />
      )}
    </div>
  );
}
