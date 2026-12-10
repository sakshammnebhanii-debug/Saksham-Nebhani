import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Instagram,
  Youtube,
  Copy,
  Check,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { PortfolioConfig } from '../types/portfolio';
import kabirPortrait from '../assets/images/kabir_portrait.png';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: PortfolioConfig;
}

export const AboutModal: React.FC<AboutModalProps> = ({
  isOpen,
  onClose,
  config,
}) => {
  // Clear any old stale local storage portrait so every device displays the new fixed portrait
  useEffect(() => {
    try {
      localStorage.removeItem('kabir_creator_portrait');
    } catch {}
  }, []);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeFilter, setActiveFilter] = useState<'all' | 'cinema' | 'brands' | 'athletics'>('all');

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when modal is open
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

  const handleCopyEmail = () => {
    const emailToCopy = config.email || 'kabirdhawan10@gmail.com';
    navigator.clipboard.writeText(emailToCopy);
    setCopiedEmail(true);
    setTimeout(() => {
      setCopiedEmail(false);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 bg-[#06070a] text-zinc-100 flex flex-col justify-between overflow-y-auto select-none font-pdf-sans"
      >

        {/* TOP BAR: Clean, Modern Editorial Header */}
        <header className="w-full px-5 sm:px-10 lg:px-14 pt-6 pb-4 flex items-center justify-between z-30 shrink-0 border-b border-white/[0.08] bg-[#06070a]/95 backdrop-blur-md sticky top-0 font-sans-clean">
          {/* Back Button */}
          <button
            onClick={onClose}
            className="group flex items-center gap-2 text-sm sm:text-base font-semibold text-zinc-400 hover:text-white transition-colors cursor-pointer py-1.5"
            aria-label="Back to main screen"
          >
            <span className="text-zinc-500 group-hover:text-amber-400 transition-colors text-lg">←</span>
            <span>Back</span>
          </button>

          {/* Center Title */}
          <div className="flex flex-col items-center text-center">
            <h1 className="text-lg sm:text-2xl md:text-3xl font-bold tracking-tight text-white">
              About Kabir Dhawan
            </h1>
          </div>

          {/* Right Spacer for balance */}
          <div className="w-20" />
        </header>

        {/* MAIN EDITORIAL BODY: Clean, Natural, High-Contrast */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 space-y-10 font-sans-clean">
          
          {/* SECTION 1: HERO OVERVIEW & PORTRAIT FRAME */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            
            {/* LEFT: PORTRAIT IMAGE FRAME */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full aspect-[4/5] max-w-[340px] sm:max-w-[380px] rounded-2xl overflow-hidden border border-white/15 bg-zinc-950 transition-all duration-300 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
                <img
                  src={kabirPortrait}
                  alt="Kabir Dhawan Portrait"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/kabir_portrait.png';
                  }}
                  className="w-full h-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl shadow-[inset_0_0_40px_rgba(0,0,0,0.6)]" />
              </div>

              {/* Clean Quick Facts Strip */}
              <div className="w-full max-w-[340px] sm:max-w-[380px] mt-4 p-4 sm:p-5 rounded-xl border border-white/[0.08] bg-zinc-900/50 backdrop-blur-sm grid grid-cols-2 gap-4 text-left">
                <div>
                  <div className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">Age</div>
                  <div className="text-base sm:text-lg font-bold text-white mt-0.5">21 Years</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">Height</div>
                  <div className="text-base sm:text-lg font-bold text-white mt-0.5">5'9" (175 cm)</div>
                </div>
                <div className="col-span-2 pt-3 border-t border-white/[0.06]">
                  <div className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                    Location & Base
                  </div>
                  <div className="text-sm sm:text-base font-medium text-zinc-200 mt-0.5">
                    Bangalore, Karnataka · New Delhi / NCR
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: EDITORIAL BIO & HEADLINE */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-amber-400 font-bold uppercase tracking-wider">
                  <span>Film Director & Screen Actor</span>
                  <span className="text-zinc-600">·</span>
                  <span className="text-zinc-300 font-medium">Founder, B09 Productions</span>
                </div>
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-none">
                  Kabir Dhawan
                </h2>
                <p className="text-base sm:text-lg lg:text-xl font-normal text-zinc-200 leading-relaxed pt-2">
                  Independent film director, screen actor, and media strategist. Leading narrative cinema, high-performance brand campaigns, and engaging digital media with a distinctive visual style.
                </p>
              </div>

              {/* 6 CLEAN DATA HIGHLIGHTS (Simple, Real, No Robotic Brackets) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {/* 1. Films Produced */}
                <div className="p-4 rounded-xl border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-900/90 transition-colors">
                  <div className="text-xs font-semibold tracking-wider uppercase text-amber-400 mb-1">
                    Cinema
                  </div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                    6
                  </div>
                  <div className="text-sm sm:text-base font-bold text-zinc-100 mt-1">Films Produced</div>
                  <div className="text-xs sm:text-sm text-zinc-400 mt-0.5">Director & Screenwriter</div>
                </div>

                {/* 2. Instagram Followers */}
                <div className="p-4 rounded-xl border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-900/90 transition-colors">
                  <div className="text-xs font-semibold tracking-wider uppercase text-pink-400 mb-1">
                    Community
                  </div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                    3500+
                  </div>
                  <div className="text-sm sm:text-base font-bold text-zinc-100 mt-1">Instagram Audience</div>
                  <div className="text-xs sm:text-sm text-zinc-400 mt-0.5">@kabirdhawan10</div>
                </div>

                {/* 3. Board Exam Score */}
                <div className="p-4 rounded-xl border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-900/90 transition-colors">
                  <div className="text-xs font-semibold tracking-wider uppercase text-cyan-400 mb-1">
                    Academics
                  </div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                    97.5%
                  </div>
                  <div className="text-sm sm:text-base font-bold text-zinc-100 mt-1">Class XII Aggregate</div>
                  <div className="text-xs sm:text-sm text-zinc-400 mt-0.5">School Topper & Head Boy</div>
                </div>

                {/* 4. Audience Emceed */}
                <div className="p-4 rounded-xl border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-900/90 transition-colors">
                  <div className="text-xs font-semibold tracking-wider uppercase text-emerald-400 mb-1">
                    Live Stage
                  </div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                    500+
                  </div>
                  <div className="text-sm sm:text-base font-bold text-zinc-100 mt-1">Attendees Emceed</div>
                  <div className="text-xs sm:text-sm text-zinc-400 mt-0.5">Festivals & Live Events</div>
                </div>

                {/* 5. Brand Contracts */}
                <div className="p-4 rounded-xl border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-900/90 transition-colors">
                  <div className="text-xs font-semibold tracking-wider uppercase text-amber-400 mb-1">
                    Commercial
                  </div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                    10+
                  </div>
                  <div className="text-sm sm:text-base font-bold text-zinc-100 mt-1">Brand Contracts</div>
                  <div className="text-xs sm:text-sm text-zinc-400 mt-0.5">National & Global Brands</div>
                </div>

                {/* 6. Degree GPA */}
                <div className="p-4 rounded-xl border border-white/[0.08] bg-zinc-900/60 hover:bg-zinc-900/90 transition-colors">
                  <div className="text-xs font-semibold tracking-wider uppercase text-indigo-400 mb-1">
                    University
                  </div>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                    3.4
                  </div>
                  <div className="text-sm sm:text-base font-bold text-zinc-100 mt-1">Christ University GPA</div>
                  <div className="text-xs sm:text-sm text-zinc-400 mt-0.5">BA Media & Psychology</div>
                </div>
              </div>

              {/* Grounded Narrative Paragraph */}
              <div className="p-4 sm:p-5 rounded-xl border border-white/[0.08] bg-zinc-900/40 text-sm sm:text-base text-zinc-200 leading-relaxed space-y-2.5">
                <p>
                  As an independent filmmaker and founder of <strong className="text-white font-bold">B09 Productions</strong>, Kabir combines direct practical discipline with writing, screen performance, and visual editing.
                </p>
                <p>
                  Rooted in competitive athletics (<span className="text-white font-semibold">National 200m Sprint & Pre-National 10m Air Pistol</span>), he brings high physical pacing, discipline, and strong presence to commercial campaigns, live stages, and film productions.
                </p>
              </div>
            </div>
          </div>

          {/* SECTION 2: WORK & PORTFOLIO DOMAINS */}
          <div className="space-y-4">
            {/* Filter buttons */}
            <div className="flex items-center justify-between flex-wrap gap-2.5 pt-3 border-t border-white/[0.08]">
              <div className="text-sm font-semibold text-zinc-300">
                Featured Work & Experience
              </div>
              <div className="flex items-center gap-1.5 p-1 bg-zinc-900/90 rounded-lg border border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setActiveFilter('all')}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all cursor-pointer ${
                    activeFilter === 'all'
                      ? 'bg-white text-black font-bold shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter('cinema')}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all cursor-pointer ${
                    activeFilter === 'cinema'
                      ? 'bg-white text-black font-bold shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Filmmaking
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter('brands')}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all cursor-pointer ${
                    activeFilter === 'brands'
                      ? 'bg-white text-black font-bold shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Brands & Commercial
                </button>
                <button
                  type="button"
                  onClick={() => setActiveFilter('athletics')}
                  className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all cursor-pointer ${
                    activeFilter === 'athletics'
                      ? 'bg-white text-black font-bold shadow-sm'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Athletics & Honors
                </button>
              </div>
            </div>

            {/* DOMAIN BLOCKS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              
              {/* BLOCK A: CINEMA & DIRECTION */}
              {(activeFilter === 'all' || activeFilter === 'cinema') && (
                <div className="p-5 sm:p-6 rounded-2xl border border-white/[0.08] bg-zinc-900/40 hover:border-amber-400/40 transition-all flex flex-col justify-between space-y-4">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                      <h3 className="text-sm sm:text-base font-bold text-white">
                        Cinema & Direction
                      </h3>
                      <span className="text-xs text-amber-400 font-semibold">B09 Productions</span>
                    </div>

                    <div className="space-y-2.5 text-sm">
                      <div className="p-3 rounded-lg bg-zinc-950/60 border border-white/[0.05]">
                        <div className="font-bold text-white text-sm sm:text-base">Dakait (2024)</div>
                        <div className="text-zinc-300 text-xs sm:text-sm mt-1 leading-relaxed">
                          Written & Directed by Kabir Dhawan. A narrative exploration of conviction, pacing, and atmosphere.
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-zinc-950/60 border border-white/[0.05]">
                        <div className="font-bold text-white text-sm sm:text-base">The Last Lie (2025)</div>
                        <div className="text-zinc-300 text-xs sm:text-sm mt-1 leading-relaxed">
                          Winner at Darpan Fest. Lead Actor & Director. High-contrast psychological tension.
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-zinc-950/60 border border-white/[0.05]">
                        <div className="flex items-center justify-between gap-2">
                          <div className="font-bold text-white text-sm sm:text-base">Adhoora (2022–2023)</div>
                          <a
                            href="/assets/aistudio/Original_Internship_Certificate_Image_8558b99c.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-950/70 hover:bg-red-900 border border-red-500/40 text-[10px] sm:text-xs font-mono text-red-200 hover:text-white transition-all shadow-sm shrink-0"
                            title="View T-Series Internship Certificate PDF"
                          >
                            <span>T-Series Certificate (PDF)</span>
                            <ArrowUpRight className="w-3 h-3 text-red-300" />
                          </a>
                        </div>
                        <div className="text-zinc-300 text-xs sm:text-sm mt-1 leading-relaxed">
                          Filmed at T-Series Film City, Noida. Director, Writer, and Lead Actor.
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-zinc-950/60 border border-white/[0.05]">
                        <div className="font-bold text-white text-sm sm:text-base">Andhbhakt & Waqt</div>
                        <div className="text-zinc-300 text-xs sm:text-sm mt-1 leading-relaxed">
                          Psychological short films exploring ideological friction and perspective.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-white/[0.06] text-xs sm:text-sm text-zinc-400">
                    <span className="text-zinc-200 font-semibold">Tools:</span> DaVinci Resolve · Premiere Pro · FCP
                  </div>
                </div>
              )}

              {/* BLOCK B: BRANDS & COMMERCIAL */}
              {(activeFilter === 'all' || activeFilter === 'brands') && (
                <div className="p-5 sm:p-6 rounded-2xl border border-white/[0.08] bg-zinc-900/40 hover:border-emerald-400/40 transition-all flex flex-col justify-between space-y-4">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                      <h3 className="text-sm sm:text-base font-bold text-white">
                        Brands & Campaigns
                      </h3>
                      <span className="text-xs text-emerald-400 font-semibold">Commercial</span>
                    </div>

                    <div className="space-y-2.5 text-sm">
                      <div className="p-3 rounded-lg bg-zinc-950/60 border border-white/[0.05]">
                        <div className="font-bold text-emerald-300 text-sm sm:text-base">Avvatar India (1-Yr Contract)</div>
                        <div className="text-zinc-300 text-xs sm:text-sm mt-1 leading-relaxed">
                          Sponsored Athlete & Content Creator (2024 – 2025). High-performance campaign shoots and visual assets.
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-zinc-950/60 border border-white/[0.05]">
                        <div className="font-bold text-white text-sm sm:text-base">Commercial Collaborations</div>
                        <div className="text-zinc-300 text-xs sm:text-sm mt-1 leading-relaxed">
                          A2G, SuperYou, Pantaloons, Evorah, Avvatar, Healthfarm Nutrition, T-Series, Zee Media, Sangeetha, Christ University Bangalore, Jack &amp; Jones, Que Universe, United Colors of Benetton.
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-zinc-950/60 border border-white/[0.05]">
                        <div className="flex items-center justify-between gap-2">
                          <div className="font-bold text-white text-sm sm:text-base">Zee Media Corporation</div>
                          <a
                            href="/assets/aistudio/Kabir_Dhawan_a02b5def.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-950/70 hover:bg-purple-900 border border-purple-500/40 text-[10px] sm:text-xs font-mono text-purple-200 hover:text-white transition-all shadow-sm shrink-0"
                            title="View Zee Media Certificate PDF"
                          >
                            <span>Zee Media Certificate (PDF)</span>
                            <ArrowUpRight className="w-3 h-3 text-purple-300" />
                          </a>
                        </div>
                        <div className="text-zinc-300 text-xs sm:text-sm mt-1 leading-relaxed">
                          Authored news articles and digital editorial pieces with focus on engagement and readership.
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-zinc-950/60 border border-white/[0.05]">
                        <div className="font-bold text-white text-sm sm:text-base">Digital Strategy & Growth</div>
                        <div className="text-zinc-300 text-xs sm:text-sm mt-1 leading-relaxed">
                          Organic reach strategy, video ad scripting, and creative performance direction.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-white/[0.06] text-xs sm:text-sm text-zinc-400">
                    <span className="text-zinc-200 font-semibold">Focus:</span> Direct-to-Consumer, Lifestyle & Fitness
                  </div>
                </div>
              )}

              {/* BLOCK C: ATHLETICS & EDUCATION */}
              {(activeFilter === 'all' || activeFilter === 'athletics') && (
                <div className="p-5 sm:p-6 rounded-2xl border border-white/[0.08] bg-zinc-900/40 hover:border-cyan-400/40 transition-all flex flex-col justify-between space-y-4">
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                      <h3 className="text-sm sm:text-base font-bold text-white">
                        Athletics & Honors
                      </h3>
                      <span className="text-xs text-cyan-400 font-semibold">Leadership</span>
                    </div>

                    <div className="space-y-2.5 text-sm">
                      <div className="p-3 rounded-lg bg-zinc-950/60 border border-white/[0.05]">
                        <div className="font-bold text-cyan-300 text-sm sm:text-base">National 200m Sprint</div>
                        <div className="text-zinc-300 text-xs sm:text-sm mt-1 leading-relaxed">
                          Represented state in Track & Field national championships. Pacing, endurance, and discipline.
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-zinc-950/60 border border-white/[0.05]">
                        <div className="font-bold text-white text-sm sm:text-base">Pre-National 10m Air Pistol</div>
                        <div className="text-zinc-300 text-xs sm:text-sm mt-1 leading-relaxed">
                          Competitive target shooting representing school and district.
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-zinc-950/60 border border-white/[0.05]">
                        <div className="font-bold text-white text-sm sm:text-base">Christ University, Bangalore</div>
                        <div className="text-zinc-300 text-xs sm:text-sm mt-1 leading-relaxed">
                          BA Communication & Media with Psychology. GPA 3.4/4.0. Media Rep for Psychology Association.
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-zinc-950/60 border border-white/[0.05]">
                        <div className="font-bold text-white text-sm sm:text-base">MRIS Charmwood (97.5%)</div>
                        <div className="text-zinc-300 text-xs sm:text-sm mt-1 leading-relaxed">
                          CBSE Class 12 School Topper, Head Boy, and Student Council President.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-white/[0.06] text-xs sm:text-sm text-zinc-400">
                    <span className="text-zinc-200 font-semibold">Leadership:</span> Head Boy · Emcee 500+ Audience
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* SECTION 3: EXCLUSIVE DESTINATION FOR LOGOS — "LET'S CONNECT" */}
          <div className="p-6 sm:p-9 rounded-2xl border border-white/[0.1] bg-gradient-to-b from-zinc-900/60 via-zinc-900/40 to-zinc-950 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Let's Connect
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-zinc-300 mt-1">
                  Open for directorial projects, screen acting roles, and brand collaborations
                </p>
              </div>

              <div className="text-left sm:text-right text-xs sm:text-sm text-zinc-400">
                <span>Bangalore, Karnataka, India</span>
              </div>
            </div>

            {/* CONNECT CARDS GRID (LOGOS EXCLUSIVELY POSITIONED HERE) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              
              {/* 1. INSTAGRAM (OFFICIAL LOGO) */}
              <a
                href={config.socials.instagram || 'https://instagram.com/kabirdhawan10'}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 sm:p-5 rounded-xl border border-white/[0.08] hover:border-pink-500/50 bg-zinc-900/60 hover:bg-zinc-850 transition-all duration-300 flex flex-col justify-between space-y-3.5 cursor-pointer shadow-md hover:shadow-[0_4px_20px_rgba(236,72,153,0.15)]"
                aria-label="Instagram Profile"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-pink-400 transition-colors" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-pink-400 font-bold">
                    Instagram
                  </div>
                  <div className="text-base sm:text-lg font-bold text-white group-hover:text-pink-200 transition-colors mt-0.5">
                    @kabirdhawan10
                  </div>
                  <div className="text-xs sm:text-sm text-zinc-400 mt-1">3500+ Followers</div>
                </div>
              </a>

              {/* 2. WHATSAPP (OFFICIAL LOGO) */}
              <a
                href="https://wa.me/917011028678?text=Hi%20Kabir%2C%20I%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect%20for%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 sm:p-5 rounded-xl border border-white/[0.08] hover:border-emerald-500/50 bg-zinc-900/60 hover:bg-zinc-850 transition-all duration-300 flex flex-col justify-between space-y-3.5 cursor-pointer shadow-md hover:shadow-[0_4px_20px_rgba(37,211,102,0.15)]"
                aria-label="Chat on WhatsApp"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[#25D366] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                    <MessageCircle className="w-6 h-6 text-white fill-current" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-emerald-400 transition-colors" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-emerald-400 font-bold">
                    WhatsApp / Phone
                  </div>
                  <div className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-200 transition-colors mt-0.5">
                    +91 70110 28678
                  </div>
                  <div className="text-xs sm:text-sm text-zinc-400 mt-1">Direct Inquiry</div>
                </div>
              </a>

              {/* 3. EMAIL (OFFICIAL LOGO) */}
              <div className="group p-4 sm:p-5 rounded-xl border border-white/[0.08] hover:border-red-500/50 bg-zinc-900/60 hover:bg-zinc-850 transition-all duration-300 flex flex-col justify-between space-y-3.5 shadow-md hover:shadow-[0_4px_20px_rgba(239,68,68,0.15)]">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#EA4335] to-[#C5221F] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    title={copiedEmail ? 'Copied to clipboard!' : 'Copy email address'}
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-red-400 font-bold">
                    Email
                  </div>
                  <a
                    href={`mailto:${config.email || 'kabirdhawan10@gmail.com'}?subject=Portfolio%20Inquiry%20%E2%80%94%20Kabir%20Dhawan`}
                    className="text-sm sm:text-base font-bold text-white hover:text-red-200 transition-colors block truncate mt-0.5"
                  >
                    {config.email || 'kabirdhawan10@gmail.com'}
                  </a>
                  <div className="text-xs sm:text-sm text-zinc-400 mt-1">
                    {copiedEmail ? 'Copied to clipboard' : 'Click to send or copy'}
                  </div>
                </div>
              </div>

              {/* 4. YOUTUBE (OFFICIAL LOGO) */}
              <a
                href={config.socials.youtube || 'https://youtube.com'}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 sm:p-5 rounded-xl border border-white/[0.08] hover:border-red-600/50 bg-zinc-900/60 hover:bg-zinc-850 transition-all duration-300 flex flex-col justify-between space-y-3.5 cursor-pointer shadow-md hover:shadow-[0_4px_20px_rgba(255,0,0,0.15)]"
                aria-label="YouTube Channel"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[#FF0000] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                    <Youtube className="w-6 h-6 text-white" />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-red-400 transition-colors" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-red-400 font-bold">
                    YouTube Channel
                  </div>
                  <div className="text-base sm:text-lg font-bold text-white group-hover:text-red-200 transition-colors mt-0.5">
                    B09 Productions
                  </div>
                  <div className="text-xs sm:text-sm text-zinc-400 mt-1">Films, Trailers & Shorts</div>
                </div>
              </a>

            </div>
          </div>

        </main>

        {/* FOOTER: Clean & Understated */}
        <footer className="w-full py-5 px-6 sm:px-12 flex flex-col sm:flex-row justify-between items-center z-30 shrink-0 border-t border-white/[0.08] text-xs sm:text-sm text-zinc-400 gap-2 font-sans-clean">
          <span>Kabir Dhawan · B09 Productions</span>
          <span className="text-zinc-500 hidden sm:inline">Film Direction · Brand Campaigns · Athletics</span>
          <span>Bangalore & New Delhi, India</span>
        </footer>
      </motion.div>
    </AnimatePresence>
  );
};
