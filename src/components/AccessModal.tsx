"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Lock, CheckCircle2, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAttribution } from '@/context/AttributionContext';

export const AccessModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({ name: '', email: '', portfolioSize: '$250k - $1M', exchange: 'Binance VIP' });
  const [submitted, setSubmitted] = useState(false);
  const { activeAttribution } = useAttribution();

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="glass-panel-gold max-w-lg w-full p-8 rounded-sm relative overflow-hidden text-[#F4F0E8]"
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-[#A5ACB5] hover:text-[#E4C77A] p-1 focus:outline-none"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#C9A45C] uppercase tracking-widest mb-2">
              <Lock className="w-3.5 h-3.5" />
              <span>Private Access Qualification</span>
            </div>

            <h3 className="font-serif text-3xl text-[#F4F0E8] font-normal">
              REQUEST SYSTEM ACCESS
            </h3>

            {activeAttribution && (
              <div className="mt-3 p-2.5 rounded bg-[#C9A45C]/10 border border-[#C9A45C]/30 text-xs font-mono text-[#E4C77A] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C9A45C]" />
                <span>Invited by {activeAttribution.influencerName} (VIP Fast-Track)</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4 font-mono text-xs">
              <div>
                <label className="block text-[#A5ACB5] uppercase mb-1">Full Legal Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lord Alexander Vance"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 rounded bg-[#050608] border border-white/10 text-[#F4F0E8] focus:border-[#C9A45C] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[#A5ACB5] uppercase mb-1">Corporate / Institutional Email</label>
                <input
                  type="email"
                  required
                  placeholder="alexander@sovereign-capital.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-3 rounded bg-[#050608] border border-white/10 text-[#F4F0E8] focus:border-[#C9A45C] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#A5ACB5] uppercase mb-1">Target Portfolio Band</label>
                  <select
                    value={formData.portfolioSize}
                    onChange={(e) => setFormData({ ...formData, portfolioSize: e.target.value })}
                    className="w-full p-3 rounded bg-[#050608] border border-white/10 text-[#F4F0E8] focus:border-[#C9A45C] focus:outline-none"
                  >
                    <option>$100k - $250k</option>
                    <option>$250k - $1M</option>
                    <option>$1M - $5M</option>
                    <option>$5M+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[#A5ACB5] uppercase mb-1">Primary Broker/Venue</label>
                  <select
                    value={formData.exchange}
                    onChange={(e) => setFormData({ ...formData, exchange: e.target.value })}
                    className="w-full p-3 rounded bg-[#050608] border border-white/10 text-[#F4F0E8] focus:border-[#C9A45C] focus:outline-none"
                  >
                    <option>Binance VIP</option>
                    <option>Interactive Brokers</option>
                    <option>Coinbase Prime</option>
                    <option>Bybit Institutional</option>
                    <option>Kraken Pro</option>
                  </select>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 rounded bg-gradient-to-r from-[#E4C77A] via-[#C9A45C] to-[#96773B] text-[#050608] font-bold text-xs uppercase tracking-[0.2em] shadow-[0_0_25px_rgba(201,164,92,0.4)] hover:shadow-[0_0_40px_rgba(201,164,92,0.7)] transition-all"
                >
                  Submit Private Application ➔
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center flex flex-col items-center">
            <CheckCircle2 className="w-16 h-16 text-[#E4C77A] mb-4 animate-bounce" />
            <h3 className="font-serif text-3xl text-[#F4F0E8]">APPLICATION RECEIVED</h3>
            <p className="mt-3 text-xs text-[#A5ACB5] font-mono leading-relaxed max-w-sm">
              Thank you, <strong className="text-[#E4C77A]">{formData.name}</strong>. A Zurich onboarding officer will reach out directly to <span className="underline">{formData.email}</span> within 4 business hours.
            </p>
            <button
              onClick={onClose}
              className="mt-6 px-6 py-2.5 rounded bg-[#C9A45C] text-[#050608] text-xs font-mono font-bold uppercase tracking-wider"
            >
              Return To Overview
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
