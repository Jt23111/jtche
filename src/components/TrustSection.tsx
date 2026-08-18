"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Eye, Sliders, ExternalLink, Star } from 'lucide-react';

export const TrustSection: React.FC = () => {
  return (
    <section className="relative py-28 sm:py-36 bg-[#07111F] text-[#F4F0E8] overflow-hidden border-t border-white/5 cv-auto">
      {/* Subtle gold glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-[#C9A45C]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-xs font-mono text-[#C9A45C] tracking-[0.3em] uppercase">
            Institutional Imperative
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light mt-3">
            TRUST IS THE <span className="gold-text-gradient font-normal">PRODUCT.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#A5ACB5] font-sans font-light">
            In quantitative wealth technology, security and transparency are not features—they are the foundational premise of our engineering.
          </p>
        </motion.div>

        {/* Three Large Pillars */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Shield,
              num: "PILLAR 01",
              title: "SECURITY",
              desc: "Encrypted end-to-end API credentials using military-grade AES-256-GCM. Permanent zero-withdrawal permissions ensure your principal assets remain 100% under your brokerage custody.",
              badge: "✓ SOC-2 Type II Certified Architecture",
              border: "border-t-[#C9A45C]"
            },
            {
              icon: Eye,
              num: "PILLAR 02",
              title: "TRANSPARENCY",
              desc: "Zero hidden fees or markups. Complete real-time auditability of every order fill, strategy signal, backtest benchmark, and execution timestamp in your dashboard.",
              badge: "✓ Real-time On-Chain & Broker Telemetry",
              border: "border-t-[#E4C77A]"
            },
            {
              icon: Sliders,
              num: "PILLAR 03",
              title: "CONTROL",
              desc: "Users maintain absolute authority over operational parameters. Adjust risk bounds, change target strategies, or trigger an instant global kill-switch at any moment.",
              badge: "✓ Instant One-Click Manual Override",
              border: "border-t-[#96773B]"
            }
          ].map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.num}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: idx * 0.15, ease: "easeOut" }}
                className={`glass-panel p-8 rounded-sm border-t-2 ${pillar.border} hover:border-t-[#E4C77A] transition-all flex flex-col justify-between`}
              >
                <div>
                  <div className="w-12 h-12 rounded bg-[#C9A45C]/15 border border-[#C9A45C]/30 flex items-center justify-center text-[#E4C77A] mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-mono text-[#C9A45C] uppercase tracking-widest">
                    {pillar.num}
                  </span>
                  <h3 className="font-serif text-2xl text-[#F4F0E8] font-normal mt-1">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-xs text-[#A5ACB5] leading-relaxed font-sans font-light">
                    {pillar.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-white/5 text-[10px] font-mono text-[#E4C77A]">
                  {pillar.badge}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Verified Public Ratings Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 glass-panel-gold p-6 sm:p-8 rounded-sm flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex flex-wrap items-center gap-8 text-center md:text-left">
            {/* Trustpilot Score */}
            <div className="flex items-center gap-3">
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-[#A5ACB5] uppercase tracking-wider">
                  TRUSTPILOT VERIFIED
                </span>
                <div className="flex items-center gap-1 text-[#E4C77A] mt-0.5">
                  <span className="font-mono text-lg font-bold">4.9</span>
                  <div className="flex text-[#E4C77A]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-[#A5ACB5] ml-1">(2,410 Reviews)</span>
                </div>
              </div>
            </div>

            {/* Google Rating */}
            <div className="flex items-center gap-3 border-l border-white/10 pl-8">
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-[#A5ACB5] uppercase tracking-wider">
                  GOOGLE ENTERPRISE
                </span>
                <div className="flex items-center gap-1 text-[#E4C77A] mt-0.5">
                  <span className="font-mono text-lg font-bold">4.8</span>
                  <div className="flex text-[#E4C77A]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-[#A5ACB5] ml-1">(1,150 Reviews)</span>
                </div>
              </div>
            </div>
          </div>

          <a
            href="#reviews"
            className="px-6 py-3 rounded-sm bg-[#050608] border border-[#C9A45C]/40 text-[#E4C77A] text-xs font-mono tracking-widest uppercase hover:bg-[#C9A45C]/15 transition-all flex items-center gap-2"
          >
            <span>Read Verified Reviews</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
