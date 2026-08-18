"use client";

import React from 'react';
import { motion } from 'framer-motion';

export const FinalCTA: React.FC<{ onRequestAccess: () => void }> = ({ onRequestAccess }) => {
  return (
    <section className="relative py-32 sm:py-44 bg-[#050608] text-[#F4F0E8] overflow-hidden border-t border-white/5 flex items-center justify-center text-center cv-auto">
      {/* Background Gold Animation */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[500px] rounded-full bg-radial from-[#C9A45C]/20 via-transparent to-transparent blur-3xl animate-pulse-slow" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl mx-auto px-6 relative z-10"
      >
        <span className="text-xs font-mono text-[#C9A45C] tracking-[0.4em] uppercase mb-4 block">
          Private Client Invitation
        </span>

        <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-[#F4F0E8] leading-none uppercase tracking-tight">
          READY TO TRADE <br />
          <span className="gold-text-gradient font-normal">DIFFERENTLY?</span>
        </h2>

        <p className="mt-6 text-sm sm:text-base text-[#A5ACB5] max-w-xl mx-auto font-sans font-light">
          Access to Aureus Privé is restricted to qualified private investors and institutional funds. Request private onboarding credentials.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
          <button
            onClick={onRequestAccess}
            className="px-9 py-4 rounded-sm bg-gradient-to-r from-[#E4C77A] via-[#C9A45C] to-[#96773B] text-[#050608] text-xs font-mono font-bold uppercase tracking-[0.2em] shadow-[0_0_35px_rgba(201,164,92,0.4)] hover:shadow-[0_0_50px_rgba(201,164,92,0.7)] transition-all transform hover:-translate-y-1"
          >
            Request Access
          </button>

          <a
            href="#technology"
            className="px-8 py-4 rounded-sm bg-[#07111F] border border-[#C9A45C]/30 text-[#F4F0E8] text-xs font-mono uppercase tracking-[0.2em] hover:border-[#C9A45C] hover:bg-[#C9A45C]/10 transition-all"
          >
            Explore The Technology
          </a>
        </div>
      </motion.div>
    </section>
  );
};
