"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link2, Sliders, LineChart, Play, ShieldCheck, Check, ArrowRight } from 'lucide-react';

const steps = [
  {
    step: "01",
    tag: "CONNECT",
    title: "Link Account & Non-Custodial API",
    desc: "Connect your supported exchange or broker account via encrypted read/trade API credentials. Your funds never leave your account.",
    detail: "Supports Binance VIP, Interactive Brokers, Coinbase Prime, Bybit Institutional, and Kraken Pro.",
    demoType: "connect"
  },
  {
    step: "02",
    tag: "CONFIGURE",
    title: "Define Risk & Strategy Parameters",
    desc: "Select your trading profile—from Delta-Neutral Grid to Volatility Arbitrage—and set strict automated loss thresholds.",
    detail: "Custom drawdown shields, dynamic trailing stop bounds, and position scaling rules.",
    demoType: "configure"
  },
  {
    step: "03",
    tag: "ANALYZE",
    title: "Neural Engine Market Processing",
    desc: "Aureus continuously scans orderbook depth, funding rate spreads, and cross-market price discrepancies across 42 venues.",
    detail: "Processes over 2.4 million orderbook events per second with institutional statistical models.",
    demoType: "analyze"
  },
  {
    step: "04",
    tag: "EXECUTE",
    title: "Autonomous Order Execution",
    desc: "When probabilistic criteria align, the system executes orders in sub-millisecond windows with zero emotional hesitation.",
    detail: "Smart Order Routing guarantees minimal market impact and execution slippage under 0.002%.",
    demoType: "execute"
  },
  {
    step: "05",
    tag: "MONITOR",
    title: "Real-time Telemetry & Command",
    desc: "Track live position health, active trades, historical performance curves, and receive encrypted mobile telemetry alerts.",
    detail: "Instant manual kill-switch available at all times for total capital sovereignty.",
    demoType: "monitor"
  }
];

export const HowItWorks: React.FC<{ onRequestAccess: () => void }> = ({ onRequestAccess }) => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [selectedExchange, setSelectedExchange] = useState('Binance VIP');
  const [riskLevel, setRiskLevel] = useState(2);
  const [strategy, setStrategy] = useState('Volatility Arbitrage');
  const [simulatedTradeStatus, setSimulatedTradeStatus] = useState('IDLE');

  const current = steps[activeStep];

  const handleSimulateTrade = () => {
    setSimulatedTradeStatus('ROUTING...');
    setTimeout(() => setSimulatedTradeStatus('EXECUTED @ $64,280.50'), 1200);
  };

  return (
    <section id="how-it-works" className="relative py-28 sm:py-36 bg-[#07111F] text-[#F4F0E8] overflow-hidden border-t border-white/5 cv-auto">
      {/* Subtle background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#C9A45C]/10 blur-[140px] rounded-full pointer-events-none" />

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
            Operational Workflow
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light mt-3">
            HOW THE SYSTEM <span className="gold-text-gradient font-normal">OPERATES</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#A5ACB5] font-sans font-light">
            A seamless, five-step luxury onboarding and autonomous trading experience engineered for simplicity and total control.
          </p>
        </motion.div>

        {/* Step Navigation Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 flex items-center justify-between border-b border-white/10 pb-6 overflow-x-auto no-scrollbar"
        >
          {steps.map((item, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={item.step}
                onClick={() => setActiveStep(idx)}
                className={`flex items-center gap-3 px-4 py-2 rounded text-left transition-all whitespace-nowrap ${
                  isActive
                    ? 'text-[#E4C77A] font-semibold border-b-2 border-[#C9A45C]'
                    : 'text-[#A5ACB5]/60 hover:text-[#A5ACB5]'
                }`}
              >
                <span className="font-mono text-sm">{item.step}</span>
                <span className="font-sans text-xs tracking-widest uppercase">{item.tag}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Interactive Step Content & Live Simulator */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Narrative Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.35 }}
              >
                <span className="text-4xl sm:text-6xl font-serif text-[#C9A45C]/40 font-light">
                  {current.step}
                </span>
                <h3 className="font-serif text-2xl sm:text-4xl text-[#F4F0E8] font-normal mt-2">
                  {current.title}
                </h3>
                <p className="mt-4 text-sm text-[#A5ACB5] leading-relaxed font-sans font-light">
                  {current.desc}
                </p>
                <div className="mt-6 p-4 rounded bg-[#050608]/70 border border-[#C9A45C]/20 text-xs font-mono text-[#E4C77A]">
                  <span className="text-[#A5ACB5]">HIGHLIGHT: </span>
                  {current.detail}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center gap-4">
              <button
                onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                className="px-6 py-3 rounded-sm bg-[#C9A45C] text-[#050608] text-xs font-mono font-bold tracking-widest uppercase hover:bg-[#E4C77A] transition-colors flex items-center gap-2"
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onRequestAccess}
                className="text-xs font-mono text-[#A5ACB5] hover:text-[#E4C77A] uppercase tracking-widest transition-colors"
              >
                Request Access ➔
              </button>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Live Interactive Preview Simulator */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel-gold p-8 rounded-sm relative min-h-[380px] flex flex-col justify-between">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-mono text-[#C9A45C] uppercase tracking-widest">
                  Live Interactive Module — Step {current.step}
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C9A45C]/20 text-[#E4C77A]">
                  SIMULATOR ONLINE
                </span>
              </div>

              {/* Dynamic Body depending on step */}
              <div className="my-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.step}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {current.demoType === 'connect' && (
                      <div className="space-y-4">
                        <p className="text-xs font-mono text-[#A5ACB5]">SELECT BROKER / EXCHANGE API:</p>
                        <div className="grid grid-cols-2 gap-3">
                          {['Binance VIP', 'Interactive Brokers', 'Coinbase Prime', 'Bybit Institutional'].map((ex) => (
                            <button
                              key={ex}
                              onClick={() => setSelectedExchange(ex)}
                              className={`p-3 rounded text-left border text-xs font-mono transition-all flex items-center justify-between ${
                                selectedExchange === ex
                                  ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#E4C77A]'
                                  : 'border-white/10 bg-[#050608]/50 text-[#A5ACB5]'
                              }`}
                            >
                              <span>{ex}</span>
                              {selectedExchange === ex && <Check className="w-4 h-4 text-[#C9A45C]" />}
                            </button>
                          ))}
                        </div>
                        <div className="p-3 rounded bg-[#050608] border border-white/5 text-[11px] font-mono text-[#A5ACB5] flex items-center justify-between">
                          <span>API Permission: Read + Trade Only</span>
                          <span className="text-[#C9A45C]">Withdrawals: DISABLED</span>
                        </div>
                      </div>
                    )}

                    {current.demoType === 'configure' && (
                      <div className="space-y-5">
                        <div>
                          <span className="text-xs font-mono text-[#A5ACB5]">STRATEGY PROFILE:</span>
                          <div className="grid grid-cols-3 gap-2 mt-2">
                            {['Grid Neutral', 'Volatility Arbitrage', 'Trend Velocity'].map((strat) => (
                              <button
                                key={strat}
                                onClick={() => setStrategy(strat)}
                                className={`p-2.5 rounded text-[11px] font-mono transition-all ${
                                  strategy === strat
                                    ? 'bg-[#C9A45C] text-[#050608] font-bold'
                                    : 'bg-[#050608] border border-white/10 text-[#A5ACB5]'
                                }`}
                              >
                                {strat}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-xs font-mono text-[#A5ACB5] mb-1">
                            <span>AUTOMATED DRAWDOWN SHIELD CAP:</span>
                            <span className="text-[#E4C77A] font-bold">-{riskLevel * 0.5}%</span>
                          </div>
                          <input
                            type="range"
                            min="1"
                            max="5"
                            value={riskLevel}
                            onChange={(e) => setRiskLevel(Number(e.target.value))}
                            className="w-full accent-[#C9A45C] bg-white/10 rounded h-1.5 cursor-pointer"
                          />
                        </div>
                      </div>
                    )}

                    {current.demoType === 'analyze' && (
                      <div className="space-y-3 font-mono text-xs">
                        <div className="flex items-center justify-between p-2.5 rounded bg-[#050608] border border-white/5">
                          <span className="text-[#A5ACB5]">Orderbook Imbalance Delta:</span>
                          <span className="text-[#E4C77A] font-semibold">+68.4% Buy Liquidity</span>
                        </div>
                        <div className="flex items-center justify-between p-2.5 rounded bg-[#050608] border border-white/5">
                          <span className="text-[#A5ACB5]">Funding Rate Arbitrage Spread:</span>
                          <span className="text-[#E4C77A] font-semibold">0.042% / 8hr</span>
                        </div>
                        <div className="flex items-center justify-between p-2.5 rounded bg-[#050608] border border-white/5">
                          <span className="text-[#A5ACB5]">Signal Confidence Score:</span>
                          <span className="text-[#C9A45C] font-semibold">96.8 / 100</span>
                        </div>
                      </div>
                    )}

                    {current.demoType === 'execute' && (
                      <div className="space-y-4 text-center">
                        <p className="text-xs font-mono text-[#A5ACB5]">SIMULATION ORDER ROUTING ROUTINE</p>
                        <button
                          onClick={handleSimulateTrade}
                          className="px-6 py-3 rounded bg-gradient-to-r from-[#E4C77A] to-[#C9A45C] text-[#050608] text-xs font-mono font-bold tracking-wider uppercase shadow-[0_0_20px_rgba(201,164,92,0.4)] hover:shadow-[0_0_30px_rgba(201,164,92,0.6)] transition-all"
                        >
                          Trigger Test Order Fill ➔
                        </button>
                        <div className="p-3 rounded bg-[#050608] border border-white/10 font-mono text-xs text-[#E4C77A]">
                          STATUS: {simulatedTradeStatus}
                        </div>
                      </div>
                    )}

                    {current.demoType === 'monitor' && (
                      <div className="space-y-3 font-mono text-xs">
                        <div className="p-3 rounded bg-[#050608] border border-[#C9A45C]/30 flex items-center justify-between">
                          <span className="text-[#A5ACB5]">Live System Portfolio Equity:</span>
                          <span className="text-lg text-[#E4C77A] font-bold">$1,248,920.00</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="p-2.5 rounded bg-[#050608] border border-white/5 text-center">
                            <span className="text-[10px] text-[#A5ACB5] uppercase">24H Net PnL</span>
                            <p className="text-sm text-[#E4C77A] font-bold mt-0.5">+$18,420.50 (+1.48%)</p>
                          </div>
                          <div className="p-2.5 rounded bg-[#050608] border border-white/5 text-center">
                            <span className="text-[10px] text-[#A5ACB5] uppercase">Active Hedged Positions</span>
                            <p className="text-sm text-[#F4F0E8] font-bold mt-0.5">4 Contracts</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Footer status */}
              <div className="border-t border-white/10 pt-3 flex items-center justify-between text-[10px] font-mono text-[#A5ACB5]">
                <span>Aureus Core Engine v4.8</span>
                <span className="text-[#C9A45C]">Encrypted End-to-End</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
