"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Cpu, ShieldCheck, Flame } from 'lucide-react';

const philosophy = [
  {
    title: "Precision over noise.",
    desc: "We filter out market hype, speculative commentary, and social sentiment chatter. Only raw orderbook depth and statistical math dictate execution."
  },
  {
    title: "Process over emotion.",
    desc: "Human psychology is the greatest points-of-failure in liquid trading. Our machines execute strategy parameters without hesitation or regret."
  },
  {
    title: "Technology over guesswork.",
    desc: "Sub-millisecond routing, low-latency colocation, and deterministic risk guards replace discretionary intuition with mathematical edge."
  },
  {
    title: "Transparency over promises.",
    desc: "We make zero fake guarantees of profit. We provide institutional infrastructure, transparent backtests, and absolute non-custodial capital sovereignty."
  }
];

export const WhoAreWe: React.FC = () => {
  return (
    <section id="about" className="relative py-28 sm:py-36 bg-[#050608] text-[#F4F0E8] overflow-hidden border-t border-white/5 cv-auto">
      {/* Background glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#C9A45C]/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Manifest Title Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <span className="text-xs font-mono text-[#C9A45C] tracking-[0.3em] uppercase">
            Company Manifesto & Engineering Philosophy
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light mt-3 leading-tight">
            WE BUILD MACHINES FOR PEOPLE WHO <br />
            <span className="gold-text-gradient font-normal">VALUE PRECISION.</span>
          </h2>
          <p className="mt-6 text-sm sm:text-base text-[#A5ACB5] font-sans font-light leading-relaxed max-w-2xl">
            Aureus Privé was founded by former quantitative research engineers and high-frequency trading architects from Zurich, London, and Singapore. We engineered this system because discretionary trading cannot compete with modern automated market micro-structure.
          </p>
        </motion.div>

        {/* Philosophy Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {philosophy.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: idx * 0.12, ease: "easeOut" }}
              className="glass-panel p-8 rounded-sm border-l-2 border-l-[#C9A45C] hover:border-l-[#E4C77A] transition-all"
            >
              <span className="text-[10px] font-mono text-[#C9A45C] tracking-widest uppercase">
                PRINCIPLE 0{idx + 1}
              </span>
              <h3 className="font-serif text-2xl text-[#F4F0E8] font-normal mt-1">
                {item.title}
              </h3>
              <p className="mt-3 text-xs text-[#A5ACB5] font-sans font-light leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Leadership & Global Presence Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 glass-panel-gold p-8 rounded-sm flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex flex-wrap items-center gap-8">
            <div className="flex flex-col">
              <span className="text-[10px] font-mono text-[#A5ACB5] uppercase">ENGINEERING COLOCATION</span>
              <span className="text-sm font-mono text-[#E4C77A] mt-1 font-semibold">Zurich • London • Singapore</span>
            </div>
            <div className="flex flex-col border-l border-white/10 pl-8">
              <span className="text-[10px] font-mono text-[#A5ACB5] uppercase">AUDIT CONFORMITY</span>
              <span className="text-sm font-mono text-[#E4C77A] mt-1 font-semibold">Non-Custodial Architecture</span>
            </div>
          </div>

          <div className="text-[11px] font-mono text-[#A5ACB5]">
            Established 2024 • Private Technology Infrastructure
          </div>
        </motion.div>
      </div>
    </section>
  );
};
