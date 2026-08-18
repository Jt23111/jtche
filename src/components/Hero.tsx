"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Lock, ArrowDown } from 'lucide-react';

const scenes = [
  {
    id: 1,
    title: "01. Sovereign Private Suite",
    desc: "Institutional trader operating in high-security environment",
    metric: "LATENCY: 0.8ms"
  },
  {
    id: 2,
    title: "02. Quantitative Order Depth",
    desc: "Sub-millisecond global liquidity pool scanning across 42 venues",
    metric: "DEPTH: $148.4M"
  },
  {
    id: 3,
    title: "03. Autonomous Execution Engine",
    desc: "Predictive neural signal routing with 0.001% target slippage",
    metric: "FILL RATE: 99.98%"
  },
  {
    id: 4,
    title: "04. Real-time Risk Shield",
    desc: "Deterministic hard-stop guards protecting capital against systemic tail risk",
    metric: "MAX DD SHIELD: -1.2%"
  },
  {
    id: 5,
    title: "05. Sovereign Vault Infrastructure",
    desc: "Cold-storage API key isolation inside Tier-4 Zurich data facility",
    metric: "SECURITY: SOC-2 TYPE II"
  },
  {
    id: 6,
    title: "06. Aureus Emblem Seal",
    desc: "The private intelligence benchmark for high net worth investors",
    metric: "STATUS: ACTIVE"
  }
];

export const Hero: React.FC<{ onRequestAccess: () => void; isReady?: boolean }> = ({ onRequestAccess, isReady = true }) => {
  const [activeScene, setActiveScene] = useState<number>(0);
  const [videoBuffered, setVideoBuffered] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Auto rotate scene meta ticker
  useEffect(() => {
    if (!isReady) return;
    const timer = setInterval(() => {
      setActiveScene((prev) => (prev + 1) % scenes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isReady]);

  // Immediate Video Preloading & Autoplay initialization on DOM Mount
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Enforce HTML5 autoplay policy attributes
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const attemptPlay = () => {
      video.play().then(() => {
        setVideoBuffered(true);
      }).catch((err) => {
        console.warn("Autoplay waiting for browser interaction:", err);
      });
    };

    if (video.readyState >= 2) {
      setVideoBuffered(true);
      attemptPlay();
    } else {
      video.onloadeddata = () => {
        setVideoBuffered(true);
        attemptPlay();
      };
      video.oncanplay = () => {
        setVideoBuffered(true);
        attemptPlay();
      };
      attemptPlay();
    }
  }, []);

  // Ensure play is active when isReady resolves to true
  useEffect(() => {
    if (isReady && videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  }, [isReady]);

  // Strict 26-second loop constraint
  const handleTimeUpdate = () => {
    if (videoRef.current && videoRef.current.currentTime >= 26) {
      videoRef.current.currentTime = 0;
    }
  };

  const currentScene = scenes[activeScene];

  return (
    <section className="relative w-full h-screen min-h-[640px] max-h-[1080px] flex flex-col justify-between overflow-hidden bg-[#050608] select-none gpu-layer">
      {/* 
        ========================================================
        FULL-BLEED FULLY RESPONSIVE BACKGROUND VIDEO (26-SEC LOOP)
        ========================================================
      */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none flex items-center justify-center bg-[#050608]">
        {/* Pre-buffer Luxury Glow Skeleton Placeholder */}
        {!videoBuffered && (
          <div className="absolute inset-0 bg-gradient-to-br from-[#050608] via-[#07111F] to-[#0B1728] flex items-center justify-center">
            <div className="w-48 h-48 rounded-full bg-[#C9A45C]/10 blur-3xl animate-pulse" />
          </div>
        )}

        <motion.video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{
            opacity: isReady ? 0.92 : 0,
            scale: 1
          }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full object-cover object-center filter contrast-[1.06] brightness-[0.95] transform-gpu"
        >
          <source src="/assets/41843382.mp4" type="video/mp4" />
        </motion.video>

        {/* Responsive Minimalist Luxury Gradient Vignettes */}
        <div className="absolute top-0 inset-x-0 h-36 sm:h-48 bg-gradient-to-b from-black/90 via-black/40 to-transparent" />
        <div className="absolute inset-y-0 left-0 w-full md:w-3/5 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-48 sm:h-64 bg-gradient-to-t from-[#050608] via-[#050608]/70 to-transparent" />
      </div>

      {/* 
        ========================================================
        RESPONSIVE UN-CLUTTERED HERO LUXURY TYPOGRAPHY OVERLAY
        ========================================================
      */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full pt-28 sm:pt-36 lg:pt-40 flex-1 flex flex-col justify-end pb-10 sm:pb-16">
        <div className="max-w-2xl">
          {/* Luxury Monospace Identifier */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#07111F]/80 backdrop-blur-md border border-[#C9A45C]/40 text-[10px] sm:text-[11px] font-mono text-[#E4C77A] tracking-[0.2em] uppercase mb-4 shadow-[0_0_20px_rgba(201,164,92,0.15)]"
          >
            <Lock className="w-3 h-3 text-[#C9A45C]" />
            <span>Aureus Privé • Private Intelligence Engine</span>
          </motion.div>

          {/* Main Cinematic Title */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[0.98] text-[#F4F0E8] font-light drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]"
          >
            TRADE WITH <span className="gold-text-gradient font-normal">INTELLIGENCE.</span>
            <br />
            EXECUTE WITH <span className="gold-text-gradient font-normal">PRECISION.</span>
          </motion.h1>

          {/* Minimalist Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="mt-3 sm:mt-5 text-xs sm:text-sm md:text-base text-[#D0D5DD] max-w-xl font-sans font-light leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
          >
            Autonomous algorithmic execution engineered for private wealth portfolios and institutional traders. Continuous strategy execution without human emotion or latency.
          </motion.p>

          {/* Clean Responsive CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <button
              onClick={onRequestAccess}
              className="w-full sm:w-auto px-7 py-3.5 rounded-sm bg-gradient-to-r from-[#E4C77A] via-[#C9A45C] to-[#96773B] text-[#050608] text-xs font-mono font-bold uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(201,164,92,0.35)] hover:shadow-[0_0_45px_rgba(201,164,92,0.65)] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Explore The System
            </button>

            <a
              href="#how-it-works"
              className="w-full sm:w-auto px-6 py-3.5 rounded-sm bg-[#050608]/80 backdrop-blur-md border border-[#C9A45C]/40 text-[#F4F0E8] text-xs font-mono tracking-[0.2em] uppercase hover:bg-[#C9A45C]/15 hover:border-[#C9A45C] transition-all flex items-center justify-center gap-2"
            >
              <span>See How It Works</span>
              <ArrowDown className="w-3.5 h-3.5 text-[#C9A45C]" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* 
        ========================================================
        TELEMETRY TICKER BAR (SLIM, NON-INTRUSIVE FOOTER)
        ========================================================
      */}
      <div className="relative z-10 w-full border-t border-[#C9A45C]/20 bg-[#050A14]/90 backdrop-blur-md py-3 sm:py-3.5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Scene Selector Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3 overflow-x-auto w-full md:w-auto no-scrollbar pb-1 md:pb-0">
            {scenes.map((scene, idx) => (
              <button
                key={scene.id}
                onClick={() => setActiveScene(idx)}
                className={`px-2.5 sm:px-3 py-1 rounded text-[10px] font-mono tracking-wider transition-all whitespace-nowrap ${
                  activeScene === idx
                    ? 'bg-[#C9A45C] text-[#050608] font-bold shadow-[0_0_10px_rgba(201,164,92,0.4)]'
                    : 'bg-[#07111F]/70 text-[#A5ACB5] border border-white/5 hover:border-[#C9A45C]/40'
                }`}
              >
                SCENE 0{scene.id}
              </button>
            ))}
          </div>

          {/* Active Scene Metric Badge */}
          <div className="flex items-center gap-4 text-xs font-mono text-[#A5ACB5]">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E4C77A] animate-pulse" />
              <span className="text-[#F4F0E8] font-medium text-[11px] sm:text-xs">{currentScene.title}</span>
            </div>
            <span className="hidden lg:inline text-[#C9A45C]">{currentScene.metric}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
