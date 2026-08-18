"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "The experience feels less like using software and more like accessing a private trading system.",
    author: "Marcus Vance",
    role: "Chief Investment Officer",
    firm: "Sovereign Family Office",
    location: "Zurich, Switzerland",
    plan: "Institutional Enterprise",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 2,
    quote: "In high-volatility events where emotion destroys retail traders, Aureus executed risk hedging with zero friction.",
    author: "Elena Rostova",
    role: "Quantitative Hedge Fund Director",
    firm: "Aethel Capital Management",
    location: "London, UK",
    plan: "Private Wealth Tier",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: 3,
    quote: "What sets Aureus apart is non-custodial sovereignty. My assets never leave my broker account while the engine handles execution.",
    author: "David Chen",
    role: "Managing Director",
    firm: "Apex Alpha Assets",
    location: "Singapore",
    plan: "Institutional Enterprise",
    verified: true,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
  }
];

export const TestimonialsSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const current = testimonials[activeIdx];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="reviews" className="relative py-28 sm:py-36 bg-[#050608] text-[#F4F0E8] overflow-hidden border-t border-white/5 cv-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-[#C9A45C]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Tag */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          <span className="text-xs font-mono text-[#C9A45C] tracking-[0.3em] uppercase">
            Client Perspectives
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light mt-2">
            INSTITUTIONAL <span className="gold-text-gradient font-normal">REVIEWS</span>
          </h2>
        </motion.div>

        {/* Editorial Single-Focus Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-16 glass-panel-gold p-8 sm:p-16 rounded-sm relative"
        >
          <Quote className="absolute top-8 left-8 w-16 h-16 text-[#C9A45C]/15 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center text-center max-w-3xl mx-auto"
            >
              {/* Main Quote */}
              <blockquote className="font-serif text-2xl sm:text-4xl lg:text-5xl font-light text-[#F4F0E8] leading-tight tracking-wide">
                “{current.quote}”
              </blockquote>

              {/* Author Info */}
              <div className="mt-10 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#C9A45C] p-0.5 shadow-[0_0_20px_rgba(201,164,92,0.3)] mb-4">
                  <img
                    src={current.avatar}
                    alt={current.author}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <h4 className="font-serif text-xl text-[#F4F0E8] font-normal">
                    {current.author}
                  </h4>
                  {current.verified && (
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-[#C9A45C]/20 border border-[#C9A45C]/40 text-[10px] font-mono text-[#E4C77A]">
                      <ShieldCheck className="w-3 h-3 text-[#C9A45C]" /> Verified Client
                    </span>
                  )}
                </div>

                <p className="text-xs font-mono text-[#A5ACB5] mt-1">
                  {current.role} — <span className="text-[#C9A45C]">{current.firm}</span>
                </p>

                <div className="mt-3 flex items-center gap-4 text-[10px] font-mono text-[#A5ACB5]/70">
                  <span>Location: {current.location}</span>
                  <span>•</span>
                  <span>Plan: {current.plan}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-6">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full border border-white/10 text-[#A5ACB5] hover:text-[#E4C77A] hover:border-[#C9A45C] transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    activeIdx === idx ? 'bg-[#C9A45C] w-6' : 'bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 rounded-full border border-white/10 text-[#A5ACB5] hover:text-[#E4C77A] hover:border-[#C9A45C] transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
