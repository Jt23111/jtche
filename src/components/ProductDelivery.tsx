"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, HardDrive, Key, Package, Sparkles, CheckCircle2 } from 'lucide-react';

const deliveryFeatures = [
  {
    icon: HardDrive,
    title: "Aerospace Titanium Hardware Key",
    desc: "Custom CNC-machined Grade 5 titanium USB key storing offline cryptographic seeds and hardware security modules."
  },
  {
    icon: Package,
    title: "Handcrafted Matte Obsidian Packaging",
    desc: "Luxury presentation box finished with champagne gold foil stamping and micro-engraved serial authentication."
  },
  {
    icon: Key,
    title: "Cryptographic Verification Card",
    desc: "Laser-engraved physical keycard containing your private non-custodial API authentication signature."
  },
  {
    icon: ShieldCheck,
    title: "White-Glove Concierge Setup",
    desc: "Direct 1-on-1 onboarding session with a senior quantitative technical specialist to configure API bounds."
  }
];

export const ProductDelivery: React.FC<{ onRequestAccess: () => void }> = ({ onRequestAccess }) => {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section className="relative py-28 sm:py-36 bg-[#07111F] text-[#F4F0E8] overflow-hidden border-t border-white/5 cv-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#C9A45C]/10 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="text-xs font-mono text-[#C9A45C] tracking-[0.3em] uppercase">
            Hardware Sovereign Vault
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light mt-3">
            THE SYSTEM. <span className="gold-text-gradient font-normal">DELIVERED.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#A5ACB5] font-sans font-light">
            Private technology product delivery. Every client receives an offline physical hardware suite engineered for total cryptographic sovereignty.
          </p>
        </motion.div>

        {/* Product Showcase Visual Grid */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Interactive Hardware Box Representation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            <div className="glass-panel-gold p-8 sm:p-12 rounded-sm relative overflow-hidden flex flex-col items-center justify-center text-center group">
              {/* Gold Ambient Glow Behind */}
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-[#C9A45C]/20 blur-3xl rounded-full pointer-events-none group-hover:scale-150 transition-transform duration-700" />

              {/* Hardware Graphic Icon */}
              <div className="relative z-10 w-32 h-32 rounded-sm bg-gradient-to-br from-[#050608] to-[#0B1728] border border-[#C9A45C]/40 p-6 flex flex-col items-center justify-center shadow-[0_0_40px_rgba(201,164,92,0.25)] mb-8">
                <HardDrive className="w-12 h-12 text-[#E4C77A] mb-2 animate-pulse-slow" />
                <span className="text-[9px] font-mono tracking-widest text-[#C9A45C] uppercase">
                  Aureus Vault 4
                </span>
              </div>

              <h3 className="font-serif text-2xl text-[#F4F0E8] font-normal">
                THE AUREUS HARDWARE VAULT KEY
              </h3>
              <p className="text-xs text-[#A5ACB5] mt-3 max-w-md font-sans font-light leading-relaxed">
                Hand-delivered anywhere globally via secure private courier. Includes hardware cold-storage credentials and encrypted fail-safe authentication.
              </p>

              {/* Serial Badge */}
              <div className="mt-6 inline-flex items-center gap-3 px-4 py-2 rounded bg-[#050608] border border-[#C9A45C]/30 text-xs font-mono text-[#E4C77A]">
                <Sparkles className="w-4 h-4 text-[#C9A45C]" />
                <span>SERIAL: AVK-2026-PRIVÉ</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Physical Delivery Pillars */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            {deliveryFeatures.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.7, delay: idx * 0.12, ease: "easeOut" }}
                  className="glass-panel p-6 rounded-sm border-l-2 border-l-[#C9A45C] hover:border-l-[#E4C77A] transition-all flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded bg-[#C9A45C]/15 border border-[#C9A45C]/30 flex items-center justify-center text-[#E4C77A] shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-[#F4F0E8] font-normal">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#A5ACB5] mt-1 font-sans font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="pt-4"
            >
              <button
                onClick={onRequestAccess}
                className="w-full py-4 rounded-sm bg-gradient-to-r from-[#E4C77A] via-[#C9A45C] to-[#96773B] text-[#050608] text-xs font-mono font-bold tracking-[0.2em] uppercase shadow-[0_0_25px_rgba(201,164,92,0.3)] hover:shadow-[0_0_40px_rgba(201,164,92,0.6)] transition-all"
              >
                Request Hardware Suite Delivery ➔
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
