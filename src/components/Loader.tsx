"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Loader: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const [phase, setPhase] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(true);

  useEffect(() => {
    // Phase 0: 0.0 - 0.5s (Pure black with subtle gold particle light)
    const timer1 = setTimeout(() => setPhase(1), 500);
    // Phase 1: 0.5 - 1.5s (Brand wordmark AUREUS PRIVÉ)
    const timer2 = setTimeout(() => setPhase(2), 1500);
    // Phase 2: 1.5 - 2.5s (Emblem morph & line drawing)
    const timer3 = setTimeout(() => setPhase(3), 2500);
    // Phase 3: 2.5 - 3.5s (Gold horizontal line sweep + PRECISION. AUTOMATION. INTELLIGENCE.)
    const timer4 = setTimeout(() => {
      setPhase(4);
      setTimeout(() => {
        setIsVisible(false);
        if (onComplete) onComplete();
      }, 800);
    }, 3600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[9999] bg-[#050608] flex flex-col items-center justify-center overflow-hidden select-none pointer-events-auto gpu-layer"
        >
          {/* Background Subtle Gold Glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              animate={{
                scale: [0.8, 1.3, 1],
                opacity: [0.1, 0.35, 0.2]
              }}
              transition={{ duration: 3.5, ease: "easeInOut" }}
              className="w-96 h-96 rounded-full bg-radial from-[#C9A45C]/30 via-transparent to-transparent blur-3xl"
            />
          </div>

          {/* Phase 0: Ambient Gold Particle Light */}
          {phase === 0 && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="w-2 h-2 rounded-full bg-[#E4C77A] shadow-[0_0_20px_#E4C77A]"
            />
          )}

          {/* Phase 1 & 2: Brand Wordmark & Logo Drawing */}
          {phase >= 1 && phase < 3 && (
            <div className="flex flex-col items-center z-10 px-6">
              {/* Wordmark */}
              <motion.div
                initial={{ opacity: 0, y: 15, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-center"
              >
                <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl tracking-[0.25em] text-[#F4F0E8] uppercase font-light">
                  Aureus <span className="text-[#C9A45C] font-normal">Privé</span>
                </h1>
                <p className="text-[10px] sm:text-xs tracking-[0.4em] text-[#A5ACB5]/70 uppercase mt-2 font-mono">
                  Private Wealth Technology
                </p>
              </motion.div>

              {/* Logo Emblem Drawing Morph (Phase 2) */}
              {phase >= 2 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7 }}
                  className="mt-6 w-16 h-16 flex items-center justify-center relative"
                >
                  <svg className="w-full h-full text-[#C9A45C]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                    <motion.path
                      d="M 50 10 L 90 90 L 10 90 Z M 50 30 L 75 80 L 25 80 Z"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1, ease: "easeInOut" }}
                    />
                    <circle cx="50" cy="50" r="4" fill="#E4C77A" />
                  </svg>
                </motion.div>
              )}
            </div>
          )}

          {/* Phase 3: Gold Horizontal Sweep & Tagline */}
          {phase >= 3 && (
            <div className="flex flex-col items-center justify-center z-10 w-full max-w-2xl px-6">
              {/* Thin horizontal gold line sweep */}
              <div className="relative w-full h-[1px] bg-white/10 overflow-hidden mb-8">
                <motion.div
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 1.1, ease: "easeInOut" }}
                  className="absolute top-0 bottom-0 w-2/3 bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent shadow-[0_0_15px_#C9A45C]"
                />
              </div>

              {/* Taglines */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex items-center justify-between w-full text-[11px] sm:text-xs md:text-sm font-mono tracking-[0.3em] text-[#C9A45C]"
              >
                <span>PRECISION.</span>
                <span>AUTOMATION.</span>
                <span>INTELLIGENCE.</span>
              </motion.div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
