"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Cpu, Zap, ShieldAlert, CheckCircle2, LineChart, ChevronRight } from 'lucide-react';

const engineStages = [
  {
    id: 'data',
    title: 'MARKET DATA',
    subtitle: 'Global Liquidity Ingestion',
    icon: Database,
    desc: 'Ingests high-frequency L2 orderbooks, tick-by-tick trades, and order imbalance metrics across crypto & equity exchanges.',
    metrics: { latency: '0.12ms', rate: '2.4M ticks/sec', status: 'SYNCHRONIZED' }
  },
  {
    id: 'analysis',
    title: 'ANALYSIS ENGINE',
    subtitle: 'Neural Pattern Recognition',
    icon: Cpu,
    desc: 'Evaluates statistical arbitrage delta, orderbook delta imbalance, and mean-reversion probabilities in real time.',
    metrics: { models: '18 Quants', confidence: '94.8%', status: 'COMPUTING' }
  },
  {
    id: 'signal',
    title: 'SIGNAL',
    subtitle: 'Alpha Generation Trigger',
    icon: Zap,
    desc: 'Formulates probabilistic order parameters, dynamic trailing stops, and directional bias vectors.',
    metrics: { signalId: 'SIG-8891', direction: 'LONG / NEUTRAL', status: 'VALIDATED' }
  },
  {
    id: 'risk',
    title: 'RISK ENGINE',
    subtitle: 'Deterministic Guardrails',
    icon: ShieldAlert,
    desc: 'Filters signals through non-custodial risk bounds, drawdown limits, leverage constraints, and capital allocation caps.',
    metrics: { maxDrawdown: '-0.8%', leverageCap: '3.0x', status: 'PASSED' }
  },
  {
    id: 'execution',
    title: 'EXECUTION',
    subtitle: 'Sub-Millisecond Order Routing',
    icon: CheckCircle2,
    desc: 'Dispatches smart orders via direct exchange colocation API connections to minimize market impact and slippage.',
    metrics: { slippage: '0.002%', venue: 'Zurich Equinix', status: 'FILLED' }
  },
  {
    id: 'monitoring',
    title: 'MONITORING',
    subtitle: 'Telemetry & Auto-Hedge',
    icon: LineChart,
    desc: 'Continuously updates equity curves, dynamically adjusts profit targets, and applies immediate kill-switches if anomalies occur.',
    metrics: { livePnl: '+1.42%', health: 'OPTIMAL', status: 'ACTIVE' }
  }
];

export const WhatIsTheBot: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(0);

  // Auto cycle engine visualization
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % engineStages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = engineStages[activeStage];

  return (
    <section id="technology" className="relative py-28 sm:py-36 bg-[#050608] overflow-hidden border-t border-white/5 cv-auto">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-[#C9A45C]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header with Framer Motion scroll animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col max-w-3xl"
        >
          <span className="text-xs font-mono text-[#C9A45C] tracking-[0.3em] uppercase mb-3">
            Core Architecture
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light text-[#F4F0E8] leading-tight">
            A NEW STANDARD FOR <br />
            <span className="gold-text-gradient font-normal">AUTOMATED TRADING</span>
          </h2>
          <p className="mt-6 text-sm sm:text-base text-[#A5ACB5] leading-relaxed font-sans font-light">
            The system continuously analyzes market conditions and executes according to predefined strategies and risk parameters, reducing the need for constant manual monitoring.
          </p>
        </motion.div>

        {/* Content Layout */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Key Platform Highlights */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            {[
              {
                title: "Non-Custodial Architecture",
                desc: "Your capital stays strictly inside your personal institutional brokerage or exchange account. Aureus connects solely via API with withdrawal privileges permanently disabled.",
                border: "border-l-[#C9A45C]"
              },
              {
                title: "Algorithmic Risk Isolation",
                desc: "Every trade is gated by a multi-tier risk matrix before execution. Capital drawdowns, volatility shocks, and flash crashes trigger automatic strategy hedging.",
                border: "border-l-[#E4C77A]"
              },
              {
                title: "Colocated Speed & Precision",
                desc: "Direct connections to Equinix LD4, NY4, and ZH4 data servers guarantee order execution in microsecond windows, avoiding market front-running.",
                border: "border-l-[#96773B]"
              }
            ].map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: idx * 0.15, ease: "easeOut" }}
                className={`glass-panel p-6 rounded-sm border-l-2 ${card.border}`}
              >
                <h3 className="font-serif text-xl text-[#F4F0E8] font-normal mb-2">
                  {card.title}
                </h3>
                <p className="text-xs text-[#A5ACB5] leading-relaxed font-sans font-light">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Interactive 6-Stage Engine Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col"
          >
            {/* Stage Selector Pipeline Bar */}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 p-2 rounded-sm bg-[#07111F]/80 border border-[#C9A45C]/20 mb-6">
              {engineStages.map((stage, idx) => {
                const Icon = stage.icon;
                const isActive = activeStage === idx;
                return (
                  <button
                    key={stage.id}
                    onClick={() => setActiveStage(idx)}
                    className={`flex flex-col items-center justify-center p-3 rounded text-center transition-all ${
                      isActive
                        ? 'bg-[#C9A45C] text-[#050608] shadow-[0_0_15px_rgba(201,164,92,0.4)] font-semibold'
                        : 'bg-transparent text-[#A5ACB5] hover:text-[#F4F0E8] hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4 mb-1.5" />
                    <span className="text-[9px] font-mono tracking-wider uppercase leading-none">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Display Active Stage Details Card */}
            <div className="glass-panel-gold p-8 rounded-sm relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-[#C9A45C]/20 border border-[#C9A45C]/40 flex items-center justify-center text-[#E4C77A]">
                        {React.createElement(current.icon, { className: "w-5 h-5" })}
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-[#C9A45C] tracking-widest uppercase">
                          Stage 0{activeStage + 1} of 06
                        </span>
                        <h4 className="font-serif text-2xl text-[#F4F0E8] font-normal">
                          {current.title}
                        </h4>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded bg-[#050608] border border-[#C9A45C]/30 text-[10px] font-mono text-[#E4C77A]">
                      <span className="w-2 h-2 rounded-full bg-[#E4C77A] animate-pulse" />
                      {current.metrics.status}
                    </div>
                  </div>

                  <p className="text-sm text-[#A5ACB5] leading-relaxed font-sans font-light mb-8">
                    {current.desc}
                  </p>

                  {/* Dynamic Live Telemetry Box */}
                  <div className="grid grid-cols-3 gap-4 p-4 rounded bg-[#050608]/90 border border-white/5">
                    {Object.entries(current.metrics).map(([key, val]) => (
                      <div key={key} className="flex flex-col">
                        <span className="text-[9px] font-mono text-[#A5ACB5]/70 uppercase tracking-widest">
                          {key}
                        </span>
                        <span className="text-xs font-mono text-[#E4C77A] font-semibold mt-1">
                          {val}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Sequential Flow Indicator */}
                  <div className="mt-6 flex items-center justify-between text-[11px] font-mono text-[#A5ACB5]">
                    <span>Pipeline Telemetry: Running</span>
                    <div className="flex items-center gap-1 text-[#C9A45C]">
                      <span>Next: {engineStages[(activeStage + 1) % engineStages.length].title}</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
