import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { PortfolioConfig } from '../types/portfolio';

interface CollaborationModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: PortfolioConfig;
}

export const CollaborationModal: React.FC<CollaborationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeCardKey, setActiveCardKey] = useState<string | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const autoDismissTimerRef = useRef<number | null>(null);

  // Close when pressing Escape key (or dismiss active tooltip first if open)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        if (activeCardKey) {
          setActiveCardKey(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, activeCardKey]);

  // Lock body scroll when full-screen modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setActiveCardKey(null);
    }
    return () => {
      document.body.style.overflow = '';
      if (autoDismissTimerRef.current) clearTimeout(autoDismissTimerRef.current);
    };
  }, [isOpen]);

  const activateCard = (cardKey: string, e: React.SyntheticEvent) => {
    e.stopPropagation();
    if (autoDismissTimerRef.current) clearTimeout(autoDismissTimerRef.current);

    if (activeCardKey === cardKey) {
      // Toggle off if already active
      setActiveCardKey(null);
    } else {
      setActiveCardKey(cardKey);
      // Auto-dismiss after 6 seconds of touch inactivity
      autoDismissTimerRef.current = window.setTimeout(() => {
        setActiveCardKey(null);
      }, 6000);
    }
  };

  const dismissActive = (e?: React.SyntheticEvent) => {
    if (e) e.stopPropagation();
    if (autoDismissTimerRef.current) clearTimeout(autoDismissTimerRef.current);
    setActiveCardKey(null);
  };

  if (!isOpen) return null;

  // ROW 1: Floating to the LEFT (A2G, SUPERYOU, PANTALOONS, EVORAH, AVVATAR, CHRIST UNIVERSITY BANGALORE, JACK AND JONES)
  const row1Brands: Array<{
    id: string;
    name: string;
    logoUrl: string;
    logoBg: string;
    url?: string;
  }> = [
    {
      id: 'a2g',
      name: 'A2G',
      logoUrl: '/assets/logos/a2g.png',
      logoBg: 'bg-white',
      url: 'https://www.instagram.com/reel/Dgff98SsSkc/?avpt=MTFjYmxsZ3g1eW5pNA==',
    },
    {
      id: 'superyou',
      name: 'SUPERYOU',
      logoUrl: '/assets/logos/superyou.svg',
      logoBg: 'bg-white',
      url: 'https://www.instagram.com/reel/DcOk-jDMe0R/?vrfl=NXkzNTcxZjZ3NG8w',
    },
    {
      id: 'pantaloons',
      name: 'PANTALOONS',
      logoUrl: '/assets/logos/pantaloons.svg',
      logoBg: 'bg-white',
      url: 'https://www.instagram.com/reel/DdCIzu_szs9/?vrfl=ZDAyejRvNHRpc28z',
    },
    {
      id: 'evorah',
      name: 'EVORAH',
      logoUrl: '/assets/logos/evorah.png',
      logoBg: 'bg-white',
      url: 'https://www.instagram.com/reel/DHDzFI6pbmj/?rpxt=MTZoZjV6c3lkZWdwbA%3D%3D',
    },
    {
      id: 'avvatar',
      name: 'AVVATAR',
      logoUrl: '/assets/logos/avvatar.png',
      logoBg: 'bg-white',
      url: 'https://www.instagram.com/reel/C5gBzZnSwMa/?srtk=dzY4aWxlcHQ5ZzQx',
    },
    {
      id: 'christuniversity',
      name: 'CHRIST UNIVERSITY BANGALORE',
      logoUrl: '/assets/logos/christuniversity.png',
      logoBg: 'bg-white',
      url: 'https://www.instagram.com/reel/C2KEJHDLziu/?utm_source=ig_web_copy_link&xtok=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==',
    },
    {
      id: 'jackandjones',
      name: 'JACK & JONES',
      logoUrl: '/assets/logos/jackandjones.svg',
      logoBg: 'bg-white',
      url: 'https://www.instagram.com/reel/Df7gdKssfMp/?bqrl=ZzBxcGpyMWp6ZDVk',
    },
  ];

  // ROW 2: Floating to the RIGHT (KD, HEALTHFARM NUTRITION, T-SERIES, ZEE MEDIA, SANGEETHA, QUE UNIVERSE)
  const row2Brands: Array<{
    id: string;
    name: string;
    logoUrl: string;
    logoBg: string;
    url?: string;
  }> = [
    {
      id: 'kd',
      name: 'KD',
      logoUrl: '/assets/logos/kd.svg',
      logoBg: 'bg-black',
    },
    {
      id: 'healthfarm',
      name: 'HEALTHFARM NUTRITION',
      logoUrl: '/assets/logos/healthfarm.png',
      logoBg: 'bg-black',
      url: 'https://www.instagram.com/reel/C3nExucRce8/?psln=cGRxcWd2eWZxNWR5',
    },
    {
      id: 'tseries',
      name: 'T-SERIES',
      logoUrl: '/assets/logos/tseries.svg',
      logoBg: 'bg-zinc-900',
      url: '/assets/aistudio/Original_Internship_Certificate_Image_8558b99c.pdf',
    },
    {
      id: 'zeemedia',
      name: 'ZEE MEDIA',
      logoUrl: '/assets/logos/zeemedia.png',
      logoBg: 'bg-white',
      url: '/assets/aistudio/Kabir_Dhawan_a02b5def.pdf',
    },
    {
      id: 'sangeetha',
      name: 'SANGEETHA.COM',
      logoUrl: '/assets/logos/sangeetha.png',
      logoBg: 'bg-white',
      url: 'https://www.instagram.com/reel/DVguK5LCbKT/?mdxt=MWNxdHlucDEwMjY1eA%3D%3D',
    },
    {
      id: 'queuniverse',
      name: 'QUE UNIVERSE',
      logoUrl: '/assets/logos/queuniverse.svg',
      logoBg: 'bg-[#08031a]',
      url: 'https://www.instagram.com/reel/DK4oL48MNon/?utm_source=ig_web_copy_link&psln=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==',
    },
    {
      id: 'benetton',
      name: 'UNITED COLORS OF BENETTON',
      logoUrl: '/assets/logos/benetton.svg',
      logoBg: 'bg-[#008860]',
      url: 'https://www.instagram.com/reel/DZE2IEpMb_u/?utm_source=ig_web_copy_link&obrf=MzRlODBiNWFlZA==&srtk=MzRlODBiNWFlZA==',
    },
  ];

  // Quadruple to guarantee infinite seamless marquee loop on all screen widths
  const marqueeRow1 = [...row1Brands, ...row1Brands, ...row1Brands, ...row1Brands];
  const marqueeRow2 = [...row2Brands, ...row2Brands, ...row2Brands, ...row2Brands];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={() => dismissActive()}
        className="fixed inset-0 z-50 bg-[#050608] text-white flex flex-col justify-between overflow-hidden select-none touch-manipulation"
      >
        {/* Floating Top Control: Minimal Title & Direct Close */}
        <div className="absolute top-0 left-0 right-0 z-30 px-6 sm:px-12 py-5 sm:py-7 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-3 pointer-events-auto">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <h1 className="text-sm sm:text-base md:text-lg font-black tracking-[0.25em] uppercase text-zinc-300">
              BRANDS I'VE WORKED WITH
            </h1>
          </div>

          <button
            onClick={onClose}
            className="pointer-events-auto group flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md transition-all duration-200 cursor-pointer shadow-2xl hover:scale-105"
            aria-label="Close full screen view"
          >
            <span className="text-xs font-mono font-bold tracking-widest text-zinc-300 group-hover:text-white uppercase hidden sm:inline">
              CLOSE [ESC]
            </span>
            <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-200" />
          </button>
        </div>

        {/* Ambient Vignette & Edge Fade Overlays */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-20 sm:w-48 md:w-80 bg-gradient-to-r from-[#050608] via-[#050608]/90 to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-20 sm:w-48 md:w-80 bg-gradient-to-l from-[#050608] via-[#050608]/90 to-transparent z-20" />

        {/* FULL SCREEN MAIN AREA: ONLY BRAND LOGOS */}
        <div className="flex-1 w-full flex flex-col justify-center items-center gap-6 sm:gap-8 md:gap-10 py-4 sm:py-6 overflow-hidden">
          {/* ROW 1: FLOATING TO THE LEFT */}
          <div className="w-full overflow-hidden py-3">
            <div
              className="animate-marquee-left flex items-center gap-6 sm:gap-8 md:gap-10"
              style={{ animationPlayState: activeCardKey ? 'paused' : undefined }}
            >
              {marqueeRow1.map((b, idx) => {
                const cardKey = `${b.id}-r1-${idx}`;
                const isActive = activeCardKey === cardKey;

                return (
                  <div
                    key={cardKey}
                    onClick={(e) => {
                      if (!b.url) return;
                      if (isTouchDevice) {
                        activateCard(cardKey, e);
                      } else {
                        window.open(b.url, '_blank', 'noopener,noreferrer');
                      }
                    }}
                    onTouchStart={() => setIsTouchDevice(true)}
                    className={`w-44 sm:w-64 md:w-80 lg:w-[22rem] h-38 sm:h-52 md:h-64 lg:h-[18rem] rounded-3xl ${b.logoBg} border shadow-[0_16px_40px_rgba(0,0,0,0.9)] flex flex-col items-center justify-between p-3.5 sm:p-6 shrink-0 group transition-all duration-300 hover:scale-[1.03] ${b.url ? 'cursor-pointer' : 'cursor-default'} relative overflow-hidden select-none ${
                      isActive
                        ? 'border-amber-400 ring-2 ring-amber-400/80 shadow-[0_0_35px_rgba(251,191,36,0.4)] scale-[1.03]'
                        : 'border-white/15 hover:border-amber-400/80 hover:shadow-[0_0_30px_rgba(251,191,36,0.25)]'
                    }`}
                    title={b.name}
                  >
                    {/* Logo Area: Reserved breathing room so bottom tooltip never obstructs it */}
                    <div className="w-full flex-1 flex items-center justify-center min-h-0 pt-1 pb-1 sm:pb-2 transition-transform duration-300">
                      <img
                        src={b.logoUrl}
                        alt={b.name}
                        className={`max-h-[70%] max-w-[85%] object-contain pointer-events-none transition-transform duration-300 ${
                          isActive ? 'scale-95' : 'group-hover:scale-105'
                        }`}
                        loading="lazy"
                      />
                    </div>

                    {/* Non-obstructive Explore Tooltip Box (when brand has a URL) */}
                    {b.url && (
                      <div
                        className={`absolute bottom-2.5 sm:bottom-3.5 left-1/2 -translate-x-1/2 z-30 transition-all duration-300 ${
                          isActive
                            ? 'opacity-100 translate-y-0 pointer-events-auto'
                            : 'opacity-0 translate-y-2 pointer-events-none sm:group-hover:opacity-100 sm:group-hover:translate-y-0 sm:group-hover:pointer-events-auto'
                        }`}
                      >
                        <div className="px-3 sm:px-4 py-1.5 rounded-full bg-zinc-950/95 text-white border border-amber-400/80 shadow-[0_6px_24px_rgba(0,0,0,0.85)] backdrop-blur-md flex items-center gap-2">
                          <a
                            href={b.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-zinc-100 hover:text-amber-400 transition-colors"
                            title={`Open ${b.name}`}
                          >
                            <span>Explore</span>
                            <ArrowUpRight className="w-3.5 h-3.5 text-amber-400 transition-transform hover:translate-x-0.5 hover:-translate-y-0.5" />
                          </a>

                          {/* Instant dismiss button for touch screens */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              dismissActive(e);
                            }}
                            className="p-1 rounded-full hover:bg-white/20 text-zinc-400 hover:text-white transition-colors cursor-pointer touch-manipulation"
                            title="Dismiss"
                            aria-label="Dismiss tooltip"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* ROW 2: FLOATING TO THE RIGHT */}
          <div className="w-full overflow-hidden py-3">
            <div
              className="animate-marquee-right flex items-center gap-6 sm:gap-8 md:gap-10"
              style={{ animationPlayState: activeCardKey ? 'paused' : undefined }}
            >
              {marqueeRow2.map((b, idx) => {
                const cardKey = `${b.id}-r2-${idx}`;
                const isActive = activeCardKey === cardKey;

                return (
                  <div
                    key={cardKey}
                    onClick={(e) => {
                      if (!b.url) return;
                      if (isTouchDevice) {
                        activateCard(cardKey, e);
                      } else {
                        window.open(b.url, '_blank', 'noopener,noreferrer');
                      }
                    }}
                    onTouchStart={() => setIsTouchDevice(true)}
                    className={`w-44 sm:w-64 md:w-80 lg:w-[22rem] h-38 sm:h-52 md:h-64 lg:h-[18rem] rounded-3xl ${b.logoBg} border shadow-[0_16px_40px_rgba(0,0,0,0.9)] flex flex-col items-center justify-between p-3.5 sm:p-6 shrink-0 group transition-all duration-300 hover:scale-[1.03] ${b.url ? 'cursor-pointer' : 'cursor-default'} relative overflow-hidden select-none ${
                      isActive
                        ? 'border-cyan-400 ring-2 ring-cyan-400/80 shadow-[0_0_35px_rgba(34,211,238,0.4)] scale-[1.03]'
                        : 'border-white/15 hover:border-cyan-400/80 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]'
                    }`}
                    title={b.name}
                  >
                    {b.id === 'kd' ? (
                      <div className="flex flex-col items-center justify-center text-center select-none w-full h-full">
                        <div className="relative flex flex-col items-center">
                          <span className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black font-pdf-serif tracking-widest bg-gradient-to-br from-white via-amber-200 to-amber-500 bg-clip-text text-transparent drop-shadow-[0_4px_24px_rgba(251,191,36,0.6)] group-hover:scale-105 transition-transform duration-300">
                            KD
                          </span>
                          <div className="w-14 sm:w-24 md:w-32 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent my-1 sm:my-2" />
                          <span className="text-[9px] sm:text-xs md:text-sm font-mono font-bold tracking-[0.35em] uppercase text-zinc-300 group-hover:text-white transition-colors">
                            KABIR DHAWAN
                          </span>
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Logo Area: Reserved breathing room so bottom tooltip never obstructs it */}
                        <div className="w-full flex-1 flex items-center justify-center min-h-0 pt-1 pb-1 sm:pb-2 transition-transform duration-300">
                          <img
                            src={b.logoUrl}
                            alt={b.name}
                            className={`max-h-[70%] max-w-[85%] object-contain pointer-events-none transition-transform duration-300 ${
                              isActive ? 'scale-95' : 'group-hover:scale-105'
                            }`}
                            loading="lazy"
                          />
                        </div>

                        {/* Non-obstructive Explore Tooltip Box */}
                        {b.url && (
                          <div
                            className={`absolute bottom-2.5 sm:bottom-3.5 left-1/2 -translate-x-1/2 z-30 transition-all duration-300 ${
                              isActive
                                ? 'opacity-100 translate-y-0 pointer-events-auto'
                                : 'opacity-0 translate-y-2 pointer-events-none sm:group-hover:opacity-100 sm:group-hover:translate-y-0 sm:group-hover:pointer-events-auto'
                            }`}
                          >
                          <div className="px-3 sm:px-4 py-1.5 rounded-full bg-zinc-950/95 text-white border border-cyan-400/80 shadow-[0_6px_24px_rgba(0,0,0,0.85)] backdrop-blur-md flex items-center gap-2">
                            <a
                              href={b.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                e.stopPropagation();
                              }}
                              className="flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-zinc-100 hover:text-cyan-400 transition-colors"
                              title={`Open ${b.name}`}
                            >
                              <span>Explore</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-cyan-400 transition-transform hover:translate-x-0.5 hover:-translate-y-0.5" />
                            </a>

                            {/* Instant dismiss button for touch screens */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                dismissActive(e);
                              }}
                              className="p-1 rounded-full hover:bg-white/20 text-zinc-400 hover:text-white transition-colors cursor-pointer touch-manipulation"
                              title="Dismiss"
                              aria-label="Dismiss tooltip"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Ambient Bottom Instructions Bar */}
        <div className="w-full py-3.5 text-center text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] text-zinc-400 select-none z-30 flex items-center justify-center gap-2 px-4">
          <span className="hidden sm:inline">Hover to preview · Click to explore · Press ESC to exit</span>
          <span className="sm:hidden">Tap brand to explore · Tap anywhere or ✕ to dismiss</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
