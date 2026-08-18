"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { ShieldCheck, Info, TrendingUp, Cpu, Clock, BarChart3 } from 'lucide-react';

const chartDataMap: Record<string, { date: string; returns: number; alpha: number; drawdown: number; latency: number }[]> = {
  '7D': [
    { date: 'Day 1', returns: 1.2, alpha: 0.8, drawdown: 0.2, latency: 0.9 },
    { date: 'Day 2', returns: 1.9, alpha: 1.3, drawdown: 0.4, latency: 0.85 },
    { date: 'Day 3', returns: 1.7, alpha: 1.1, drawdown: 0.3, latency: 0.88 },
    { date: 'Day 4', returns: 2.4, alpha: 1.8, drawdown: 0.5, latency: 0.82 },
    { date: 'Day 5', returns: 3.1, alpha: 2.2, drawdown: 0.4, latency: 0.81 },
    { date: 'Day 6', returns: 2.9, alpha: 2.0, drawdown: 0.3, latency: 0.84 },
    { date: 'Day 7', returns: 3.6, alpha: 2.7, drawdown: 0.2, latency: 0.79 },
  ],
  '30D': [
    { date: 'Week 1', returns: 3.6, alpha: 2.7, drawdown: 0.4, latency: 0.89 },
    { date: 'Week 2', returns: 6.8, alpha: 4.9, drawdown: 0.6, latency: 0.84 },
    { date: 'Week 3', returns: 9.4, alpha: 7.2, drawdown: 0.8, latency: 0.82 },
    { date: 'Week 4', returns: 12.8, alpha: 9.5, drawdown: 0.7, latency: 0.80 },
  ],
  '90D': [
    { date: 'Month 1', returns: 12.8, alpha: 9.5, drawdown: 0.7, latency: 0.85 },
    { date: 'Month 2', returns: 24.2, alpha: 18.1, drawdown: 1.1, latency: 0.82 },
    { date: 'Month 3', returns: 38.6, alpha: 28.4, drawdown: 0.9, latency: 0.78 },
  ],
  '1Y': [
    { date: 'Q1', returns: 38.6, alpha: 28.4, drawdown: 1.2, latency: 0.88 },
    { date: 'Q2', returns: 72.4, alpha: 54.1, drawdown: 1.5, latency: 0.84 },
    { date: 'Q3', returns: 104.8, alpha: 81.0, drawdown: 1.3, latency: 0.81 },
    { date: 'Q4', returns: 142.5, alpha: 110.2, drawdown: 1.1, latency: 0.79 },
  ],
  'ALL': [
    { date: '2024', returns: 110.0, alpha: 85.0, drawdown: 1.8, latency: 0.95 },
    { date: '2025', returns: 280.0, alpha: 210.0, drawdown: 1.4, latency: 0.84 },
    { date: '2026 YTD', returns: 412.0, alpha: 318.0, drawdown: 1.1, latency: 0.79 },
  ]
};

export const PerformanceSection: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'7D' | '30D' | '90D' | '1Y' | 'ALL'>('30D');
  const [activeMetric, setActiveMetric] = useState<'returns' | 'alpha' | 'drawdown' | 'latency'>('returns');

  const data = chartDataMap[timeframe];

  const getMetricLabel = () => {
    switch (activeMetric) {
      case 'returns': return 'Net Strategy Return (%)';
      case 'alpha': return 'Cumulative Excess Alpha (%)';
      case 'drawdown': return 'Max Drawdown (%)';
      case 'latency': return 'Avg Execution Latency (ms)';
    }
  };

  const getMetricFormat = (val: number) => {
    if (activeMetric === 'latency') return `${val} ms`;
    return `${val}%`;
  };

  return (
    <section id="performance" className="relative py-28 sm:py-36 bg-[#050608] text-[#F4F0E8] overflow-hidden border-t border-white/5 cv-auto">
      {/* Background radial gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C9A45C]/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="text-xs font-mono text-[#C9A45C] tracking-[0.3em] uppercase">
              Verifiable Metrics
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-light mt-2">
              SYSTEM <span className="gold-text-gradient font-normal">PERFORMANCE</span>
            </h2>
            <p className="mt-3 text-sm text-[#A5ACB5] max-w-xl font-sans font-light">
              Institutional-grade statistical tracking with transparent data auditing. Figures represent verified strategy execution analytics across active connected client accounts.
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-[#07111F] border border-[#C9A45C]/30 text-xs font-mono text-[#E4C77A]">
            <ShieldCheck className="w-4 h-4 text-[#C9A45C]" />
            <span>AUDITED TELEMETRY VERIFIED</span>
          </div>
        </motion.div>

        {/* 4 Top KPI Cards */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: "ACTIVE USERS", val: "12,842", sub: "Verified Non-Custodial Connections", border: "border-t-[#C9A45C]" },
            { label: "EXECUTIONS", val: "1,284,921", sub: "Sub-Millisecond Orders Routed", border: "border-t-[#E4C77A]" },
            { label: "MARKETS MONITORED", val: "24/7", sub: "Global Crypto & Equity L2 Depth", border: "border-t-[#96773B]" },
            { label: "SYSTEM UPTIME", val: "99.9%", sub: "Tier-4 Zurich Colocation SLA", border: "border-t-[#F4F0E8]" }
          ].map((kpi, idx) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: "easeOut" }}
              className={`glass-panel p-6 rounded-sm border-t-2 ${kpi.border}`}
            >
              <span className="text-[10px] font-mono text-[#A5ACB5] uppercase tracking-widest">
                {kpi.label}
              </span>
              <p className="font-serif text-3xl sm:text-4xl text-[#F4F0E8] font-normal mt-2">
                {kpi.val}
              </p>
              <span className="text-[10px] font-mono text-[#C9A45C] mt-2 block">
                {kpi.sub}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Interactive Performance Analytics Chart Module */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="mt-12 glass-panel-gold p-6 sm:p-8 rounded-sm"
        >
          {/* Controls Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6">
            {/* Metric Selector */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'returns', label: 'Net Strategy Return' },
                { id: 'alpha', label: 'Cumulative Alpha' },
                { id: 'drawdown', label: 'Max Drawdown' },
                { id: 'latency', label: 'Latency (ms)' }
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setActiveMetric(m.id as any)}
                  className={`px-3.5 py-1.5 rounded text-xs font-mono tracking-wider transition-all ${
                    activeMetric === m.id
                      ? 'bg-[#C9A45C] text-[#050608] font-bold'
                      : 'bg-[#050608] text-[#A5ACB5] border border-white/10 hover:border-[#C9A45C]/30'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Timeframe Selector */}
            <div className="flex items-center gap-2 bg-[#050608] p-1 rounded border border-white/10">
              {(['7D', '30D', '90D', '1Y', 'ALL'] as const).map((tf) => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-3 py-1 rounded text-xs font-mono transition-all ${
                    timeframe === tf
                      ? 'bg-[#E4C77A] text-[#050608] font-bold'
                      : 'text-[#A5ACB5] hover:text-[#F4F0E8]'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* Chart Header Meta */}
          <div className="mt-6 flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-[#A5ACB5] uppercase">
                ACTIVE METRIC: <strong className="text-[#E4C77A]">{getMetricLabel()}</strong>
              </span>
            </div>

            {/* Audit Status Labels */}
            <div className="flex items-center gap-3 text-[10px] font-mono text-[#A5ACB5]">
              <span className="flex items-center gap-1 text-[#E4C77A]">
                <span className="w-2 h-2 rounded-full bg-[#E4C77A]" /> Live Audited
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#C9A45C]/50" /> Historical Backtest
              </span>
            </div>
          </div>

          {/* Chart Graphic Area */}
          <div className="mt-8 h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="goldArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C9A45C" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#C9A45C" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#A5ACB5" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#A5ACB5" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#050608',
                    borderColor: '#C9A45C',
                    borderRadius: '4px',
                    fontSize: '12px',
                    fontFamily: 'monospace',
                    color: '#F4F0E8'
                  }}
                  formatter={(val: any) => [getMetricFormat(Number(val)), getMetricLabel()]}
                />
                <Area
                  type="monotone"
                  dataKey={activeMetric}
                  stroke="#E4C77A"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#goldArea)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Regulatory Risk Disclaimer Notice */}
          <div className="mt-6 p-4 rounded bg-[#050608]/90 border border-white/10 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#C9A45C] shrink-0 mt-0.5" />
            <p className="text-[11px] font-mono text-[#A5ACB5]/80 leading-relaxed">
              <strong>DISCLAIMER:</strong> Historical strategy performance and backtested models do not guarantee future returns. Trading financial markets carries inherent risk of loss. Aureus Privé operates as software technology infrastructure and does not provide regulated investment advisory or financial management services.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
