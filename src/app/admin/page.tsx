"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAttribution } from '@/context/AttributionContext';
import {
  LayoutDashboard,
  Users,
  Activity,
  Share2,
  TrendingUp,
  Globe,
  Smartphone,
  Monitor,
  ShieldAlert,
  ShieldCheck,
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  KeyRound,
  AlertTriangle,
  Clock
} from 'lucide-react';

export default function AdminCommandCenterPage() {
  const { influencers, sessions, todayStats } = useAttribution();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [passphraseInput, setPassphraseInput] = useState('');
  const [showPassphrase, setShowPassphrase] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [remainingAttempts, setRemainingAttempts] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState(false);

  const [activeTab, setActiveTab] = useState<'dashboard' | 'live' | 'influencers' | 'funnel' | 'journey'>('dashboard');
  const [selectedInfluencerId, setSelectedInfluencerId] = useState<string>('alex');
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(sessions[0]?.id || null);

  const selectedInfluencer = influencers.find(i => i.id === selectedInfluencerId) || influencers[0];
  const selectedSession = sessions.find(s => s.id === selectedSessionId) || sessions[0];

  // Verify Session Authentication Status on Mount
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch('/api/admin/auth');
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            setIsAuthenticated(true);
            return;
          }
        }
        setIsAuthenticated(false);
      } catch (err) {
        setIsAuthenticated(false);
      }
    }
    checkAuth();
  }, []);

  // Login Authentication Handler
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passphraseInput.trim() || isSubmitting) return;

    setIsSubmitting(true);
    setAuthError(null);

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passphrase: passphraseInput })
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsAuthenticated(true);
        setPassphraseInput('');
        setAuthError(null);
      } else {
        setAuthError(data.error || 'Authentication Denied');
        if (data.remainingAttempts !== undefined) {
          setRemainingAttempts(data.remainingAttempts);
        }
        if (data.isLocked) {
          setIsLocked(true);
        }
      }
    } catch (err) {
      setAuthError('Connection error to Security Authentication Engine');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Logout / Lock Vault Handler
  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth', { method: 'DELETE' });
    } catch (err) {
      console.warn("Logout request completed");
    } finally {
      setIsAuthenticated(false);
      setPassphraseInput('');
    }
  };

  // Funnel Data
  const funnelData = [
    { stage: 'Total Traffic', count: 12421, pct: 100 },
    { stage: 'Watched Hero Video', count: 7820, pct: 62.9 },
    { stage: 'Viewed Bot Engine', count: 4211, pct: 33.9 },
    { stage: 'Viewed Pricing/Tech', count: 1842, pct: 14.8 },
    { stage: 'Registrations', count: 812, pct: 6.5 },
    { stage: 'Conversions', count: 92, pct: 0.74 }
  ];

  // 1. Initial Checking Loading Screen
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-[#050608] text-[#F4F0E8] flex items-center justify-center font-mono text-xs">
        <div className="flex items-center gap-3 px-6 py-4 rounded bg-[#07111F] border border-[#C9A45C]/30 shadow-[0_0_30px_rgba(201,164,92,0.2)]">
          <Lock className="w-4 h-4 text-[#C9A45C] animate-pulse" />
          <span>VERIFYING VAULT SECURITY SESSION...</span>
        </div>
      </div>
    );
  }

  // 2. Unauthenticated Security Auth Vault Screen
  if (!isAuthenticated) {
    return (
      <main className="min-h-screen bg-[#050608] text-[#F4F0E8] font-sans flex items-center justify-center p-6 selection:bg-[#C9A45C] selection:text-[#050608] relative overflow-hidden">
        {/* Ambient Gold Grid & Background Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(#C9A45C_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-[#C9A45C]/5 blur-3xl pointer-events-none" />

        {/* Security Vault Dialog Box */}
        <div className="w-full max-w-md relative z-10 glass-panel-gold p-8 sm:p-10 rounded-sm shadow-[0_0_60px_rgba(0,0,0,0.9)] border border-[#C9A45C]/40">
          {/* Header Seal */}
          <div className="text-center mb-8">
            <div className="inline-flex p-3 rounded-full bg-[#07111F] border border-[#C9A45C] text-[#E4C77A] mb-4 shadow-[0_0_20px_rgba(201,164,92,0.3)]">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl text-[#F4F0E8] font-light tracking-wide">
              AUREUS PRIVÉ <span className="gold-text-gradient font-normal">VAULT</span>
            </h1>
            <p className="text-xs font-mono text-[#A5ACB5] mt-2 tracking-widest uppercase">
              Private Institutional Command Authentication
            </p>
          </div>

          {/* Error Banner */}
          {authError && (
            <div className="mb-6 p-4 rounded bg-red-950/80 border border-red-500/50 text-red-200 text-xs font-mono flex items-start gap-3 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block mb-0.5">SECURITY VERIFICATION FAILED</span>
                <span>{authError}</span>
              </div>
            </div>
          )}

          {/* Passphrase Form */}
          <form onSubmit={handleAuthSubmit} className="space-y-6">
            <div>
              <label className="block text-[11px] font-mono text-[#E4C77A] tracking-wider uppercase mb-2 flex items-center justify-between">
                <span>MASTER SECURITY PASSPHRASE</span>
                <KeyRound className="w-3.5 h-3.5 text-[#C9A45C]" />
              </label>

              <div className="relative">
                <input
                  type={showPassphrase ? 'text' : 'password'}
                  value={passphraseInput}
                  onChange={(e) => setPassphraseInput(e.target.value)}
                  placeholder="Enter Master Security Key..."
                  disabled={isSubmitting || isLocked}
                  className="w-full bg-[#050608] border border-white/15 focus:border-[#C9A45C] focus:ring-1 focus:ring-[#C9A45C] text-[#F4F0E8] text-sm font-mono px-4 py-3.5 rounded-sm outline-none transition-all placeholder:text-[#A5ACB5]/40 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassphrase(!showPassphrase)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#A5ACB5] hover:text-[#E4C77A] transition-colors"
                >
                  {showPassphrase ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting || isLocked || !passphraseInput.trim()}
              className="w-full py-4 rounded-sm bg-gradient-to-r from-[#E4C77A] via-[#C9A45C] to-[#96773B] text-[#050608] text-xs font-mono font-bold uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(201,164,92,0.35)] hover:shadow-[0_0_45px_rgba(201,164,92,0.65)] transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Lock className="w-4 h-4 animate-spin text-[#050608]" />
                  <span>AUTHENTICATING KEY...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>UNLOCK COMMAND CENTER</span>
                </>
              )}
            </button>
          </form>

          {/* Footer Security Badges */}
          <div className="mt-8 pt-6 border-t border-white/10 text-center font-mono text-[10px] text-[#A5ACB5]/60 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <ShieldAlert className="w-3 h-3 text-[#C9A45C]" /> 15-MIN BRUTE-FORCE SHIELD
            </span>
            <span>NODE: ZURICH ZH4</span>
          </div>

          <div className="mt-4 text-center">
            <Link href="/" className="text-xs font-mono text-[#A5ACB5] hover:text-[#E4C77A] transition-colors inline-flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" /> Return to Public Site
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // 3. Authenticated Command Center Interface
  return (
    <main className="min-h-screen bg-[#050608] text-[#F4F0E8] font-sans flex flex-col selection:bg-[#C9A45C] selection:text-[#050608]">
      {/* Top Header Command Bar */}
      <header className="bg-[#07111F] border-b border-[#C9A45C]/30 py-4 px-6 lg:px-12 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="p-2 rounded bg-[#050608] border border-white/10 text-[#A5ACB5] hover:text-[#E4C77A] transition-all"
            title="Return to Public Site"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#E4C77A] animate-pulse" />
            <span className="font-serif text-xl tracking-[0.2em] text-[#F4F0E8]">
              COMMAND <span className="text-[#C9A45C]">CENTER</span>
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C9A45C]/20 border border-[#C9A45C]/40 text-[#E4C77A]">
              ENCRYPTED v4.8
            </span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <Link
            href="/referrals"
            className="text-xs font-mono text-[#C9A45C] hover:underline flex items-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5" /> Referrals Portal
          </Link>
          
          <div className="text-right text-[11px] font-mono text-[#A5ACB5] hidden sm:block">
            <span className="block text-[#F4F0E8]">OPERATOR: SUPER_ADMIN</span>
            <span className="text-emerald-400">STATUS: AUTHENTICATED VAULT</span>
          </div>

          {/* Secure Session Logout Button */}
          <button
            onClick={handleLogout}
            className="px-3.5 py-2 rounded bg-[#050608] border border-red-500/40 text-red-300 hover:bg-red-950/50 hover:border-red-500 font-mono text-xs transition-all flex items-center gap-2"
            title="Lock Vault & Terminate Session"
          >
            <LogOut className="w-3.5 h-3.5 text-red-400" />
            <span className="hidden sm:inline">LOCK VAULT</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Navigation Sidebar */}
        <aside className="w-full lg:w-64 bg-[#07111F]/90 border-r border-white/10 p-6 flex flex-col justify-between shrink-0">
          <div className="space-y-6">
            <div>
              <span className="text-[10px] font-mono text-[#A5ACB5]/60 uppercase tracking-widest block mb-3">
                INTELLIGENCE MODULES
              </span>
              <nav className="flex flex-col space-y-1 font-mono text-xs">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded transition-all text-left ${
                    activeTab === 'dashboard'
                      ? 'bg-[#C9A45C] text-[#050608] font-bold shadow-[0_0_12px_rgba(201,164,92,0.4)]'
                      : 'text-[#A5ACB5] hover:text-[#F4F0E8] hover:bg-white/5'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard Overview</span>
                </button>

                <button
                  onClick={() => setActiveTab('live')}
                  className={`flex items-center justify-between px-3 py-2.5 rounded transition-all text-left ${
                    activeTab === 'live'
                      ? 'bg-[#C9A45C] text-[#050608] font-bold shadow-[0_0_12px_rgba(201,164,92,0.4)]'
                      : 'text-[#A5ACB5] hover:text-[#F4F0E8] hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Activity className="w-4 h-4" />
                    <span>Live Traffic Stream</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                </button>

                <button
                  onClick={() => setActiveTab('influencers')}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded transition-all text-left ${
                    activeTab === 'influencers'
                      ? 'bg-[#C9A45C] text-[#050608] font-bold shadow-[0_0_12px_rgba(201,164,92,0.4)]'
                      : 'text-[#A5ACB5] hover:text-[#F4F0E8] hover:bg-white/5'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>Influencer Matrix</span>
                </button>

                <button
                  onClick={() => setActiveTab('funnel')}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded transition-all text-left ${
                    activeTab === 'funnel'
                      ? 'bg-[#C9A45C] text-[#050608] font-bold shadow-[0_0_12px_rgba(201,164,92,0.4)]'
                      : 'text-[#A5ACB5] hover:text-[#F4F0E8] hover:bg-white/5'
                  }`}
                >
                  <TrendingUp className="w-4 h-4" />
                  <span>Attribution Funnel</span>
                </button>

                <button
                  onClick={() => setActiveTab('journey')}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded transition-all text-left ${
                    activeTab === 'journey'
                      ? 'bg-[#C9A45C] text-[#050608] font-bold shadow-[0_0_12px_rgba(201,164,92,0.4)]'
                      : 'text-[#A5ACB5] hover:text-[#F4F0E8] hover:bg-white/5'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  <span>Visitor Path Trace</span>
                </button>
              </nav>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-[10px] font-mono text-[#A5ACB5]/60 space-y-1">
            <div className="flex items-center gap-1.5 text-[#E4C77A]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C9A45C]" />
              <span>TLS 1.3 • AES-256 GCM</span>
            </div>
            <div>Node: Zurich HQ (ZH4)</div>
          </div>
        </aside>

        {/* Dynamic Body Content Area */}
        <div className="flex-1 p-6 lg:p-10 space-y-8 overflow-y-auto">
          {/* 1. Dashboard Overview Tab */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Top KPI Grid */}
              <div>
                <span className="text-xs font-mono text-[#C9A45C] tracking-[0.3em] uppercase block mb-3">
                  REALTIME TODAY AGGREGATION
                </span>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="glass-panel p-5 rounded-sm border-l-2 border-l-[#C9A45C]">
                    <span className="text-[10px] font-mono text-[#A5ACB5] uppercase">Total Visitors</span>
                    <p className="font-serif text-3xl text-[#F4F0E8] mt-1">{todayStats.visitors.toLocaleString()}</p>
                    <span className="text-[10px] text-emerald-400 font-mono mt-1 block">↑ +18.4% vs yesterday</span>
                  </div>

                  <div className="glass-panel p-5 rounded-sm border-l-2 border-l-[#E4C77A]">
                    <span className="text-[10px] font-mono text-[#A5ACB5] uppercase">Unique Visitors</span>
                    <p className="font-serif text-3xl text-[#E4C77A] mt-1">{todayStats.uniqueVisitors.toLocaleString()}</p>
                    <span className="text-[10px] text-emerald-400 font-mono mt-1 block">81.0% Unique Ratio</span>
                  </div>

                  <div className="glass-panel p-5 rounded-sm border-l-2 border-l-[#96773B]">
                    <span className="text-[10px] font-mono text-[#A5ACB5] uppercase">Referral Clicks</span>
                    <p className="font-serif text-3xl text-[#F4F0E8] mt-1">{todayStats.referralClicks.toLocaleString()}</p>
                    <span className="text-[10px] text-[#C9A45C] font-mono mt-1 block">4 Influencers Active</span>
                  </div>

                  <div className="glass-panel p-5 rounded-sm border-l-2 border-l-[#F4F0E8]">
                    <span className="text-[10px] font-mono text-[#A5ACB5] uppercase">Conversions (Paid)</span>
                    <p className="font-serif text-3xl text-[#E4C77A] mt-1">{todayStats.conversions}</p>
                    <span className="text-[10px] text-emerald-400 font-mono mt-1 block">CR: {todayStats.conversionRate}%</span>
                  </div>
                </div>
              </div>

              {/* Influencer Quick Breakdown Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="glass-panel-gold p-6 rounded-sm">
                  <h3 className="font-serif text-xl text-[#F4F0E8] mb-4 flex items-center justify-between">
                    <span>TOP INFLUENCER TRAFFIC LEADERBOARD</span>
                    <Share2 className="w-4 h-4 text-[#C9A45C]" />
                  </h3>
                  <div className="space-y-3 font-mono text-xs">
                    {influencers.map((inf) => (
                      <div
                        key={inf.id}
                        onClick={() => { setSelectedInfluencerId(inf.id); setActiveTab('influencers'); }}
                        className="p-3 rounded bg-[#050608] border border-white/10 hover:border-[#C9A45C] transition-all flex items-center justify-between cursor-pointer"
                      >
                        <div className="flex items-center gap-3">
                          <img src={inf.avatar} alt={inf.name} className="w-8 h-8 rounded-full object-cover" />
                          <div>
                            <span className="font-bold text-[#E4C77A]">{inf.name}</span>
                            <span className="text-[10px] text-[#A5ACB5] block">{inf.channel} • /r/{inf.code}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-[#F4F0E8]">{inf.visits.toLocaleString()} Visits</span>
                          <span className="text-[10px] text-[#C9A45C] block">{inf.conversions} Conversions (${(inf.revenue / 1000).toFixed(0)}k)</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Realtime Session Stream Quick Window */}
                <div className="glass-panel-gold p-6 rounded-sm">
                  <h3 className="font-serif text-xl text-[#F4F0E8] mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>LIVE VISITORS FEED</span>
                    </div>
                    <button
                      onClick={() => setActiveTab('live')}
                      className="text-xs font-mono text-[#C9A45C] hover:underline"
                    >
                      View All ➔
                    </button>
                  </h3>
                  <div className="space-y-3 font-mono text-xs">
                    {sessions.slice(0, 4).map((s) => (
                      <div
                        key={s.id}
                        onClick={() => { setSelectedSessionId(s.id); setActiveTab('journey'); }}
                        className="p-3 rounded bg-[#050608] border border-white/5 hover:border-[#C9A45C] transition-all flex items-center justify-between cursor-pointer"
                      >
                        <div className="flex items-center gap-2">
                          {s.device === 'Mobile' ? <Smartphone className="w-4 h-4 text-[#C9A45C]" /> : <Monitor className="w-4 h-4 text-[#E4C77A]" />}
                          <div>
                            <span className="text-[#F4F0E8]">{s.id} ({s.country})</span>
                            <span className="text-[10px] text-[#A5ACB5] block">Ref: {s.influencerName} • {s.activePage}</span>
                          </div>
                        </div>
                        <span className="text-[10px] text-[#E4C77A] font-bold">{s.duration}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. Live Traffic Stream Tab */}
          {activeTab === 'live' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono text-[#C9A45C] tracking-[0.3em] uppercase">
                    Realtime Telemetry Monitor
                  </span>
                  <h2 className="font-serif text-3xl text-[#F4F0E8] font-light">
                    LIVE VISITORS STREAM
                  </h2>
                </div>

                <div className="px-3 py-1 rounded bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 font-mono text-xs flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>5 ACTIVE REALTIME SESSIONS</span>
                </div>
              </div>

              <div className="glass-panel-gold p-6 rounded-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-[#A5ACB5]">
                        <th className="py-3 px-4">Visitor ID</th>
                        <th className="py-3 px-4">Geographic Origin</th>
                        <th className="py-3 px-4">Device</th>
                        <th className="py-3 px-4">Attributed Referral</th>
                        <th className="py-3 px-4">Active Page</th>
                        <th className="py-3 px-4">Active Duration</th>
                        <th className="py-3 px-4 text-center">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-[#F4F0E8]">
                      {sessions.map((s) => (
                        <tr key={s.id} className="hover:bg-white/5 transition-colors">
                          <td className="py-4 px-4 font-bold text-[#E4C77A]">{s.id}</td>
                          <td className="py-4 px-4">{s.country}</td>
                          <td className="py-4 px-4">{s.device}</td>
                          <td className="py-4 px-4 text-[#C9A45C]">/r/{s.referralCode} ({s.influencerName})</td>
                          <td className="py-4 px-4">{s.activePage}</td>
                          <td className="py-4 px-4 font-bold">{s.duration}</td>
                          <td className="py-4 px-4 text-center">
                            <button
                              onClick={() => { setSelectedSessionId(s.id); setActiveTab('journey'); }}
                              className="px-3 py-1 rounded bg-[#07111F] border border-white/10 hover:border-[#C9A45C] text-[#E4C77A] text-[11px]"
                            >
                              Trace Journey ➔
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* 3. Influencer Matrix Tab */}
          {activeTab === 'influencers' && (
            <div className="space-y-8">
              <div>
                <span className="text-xs font-mono text-[#C9A45C] tracking-[0.3em] uppercase">
                  Attribution Intelligence
                </span>
                <h2 className="font-serif text-3xl text-[#F4F0E8] font-light">
                  INFLUENCER PERFORMANCE MATRIX
                </h2>
              </div>

              {/* Selector Tabs */}
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {influencers.map((inf) => (
                  <button
                    key={inf.id}
                    onClick={() => setSelectedInfluencerId(inf.id)}
                    className={`px-4 py-2 rounded font-mono text-xs transition-all ${
                      selectedInfluencerId === inf.id
                        ? 'bg-[#C9A45C] text-[#050608] font-bold'
                        : 'bg-[#07111F] text-[#A5ACB5] border border-white/10'
                    }`}
                  >
                    {inf.name} ({inf.channel})
                  </button>
                ))}
              </div>

              {/* Selected Influencer Detailed Deep-Dive */}
              <div className="glass-panel-gold p-8 rounded-sm space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-6">
                  <div className="flex items-center gap-4">
                    <img
                      src={selectedInfluencer.avatar}
                      alt={selectedInfluencer.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-[#C9A45C]"
                    />
                    <div>
                      <h3 className="font-serif text-2xl text-[#F4F0E8] font-normal">
                        {selectedInfluencer.name}
                      </h3>
                      <p className="text-xs font-mono text-[#C9A45C]">
                        Primary Channel: {selectedInfluencer.channel} • Code: /r/{selectedInfluencer.code}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-center font-mono">
                    <div className="p-3 rounded bg-[#050608] border border-white/10">
                      <span className="text-[10px] text-[#A5ACB5] block uppercase">Total Traffic</span>
                      <span className="text-xl text-[#F4F0E8] font-bold">{selectedInfluencer.visits.toLocaleString()}</span>
                    </div>
                    <div className="p-3 rounded bg-[#050608] border border-white/10">
                      <span className="text-[10px] text-[#A5ACB5] block uppercase">Unique Visitors</span>
                      <span className="text-xl text-[#E4C77A] font-bold">{selectedInfluencer.uniqueVisitors.toLocaleString()}</span>
                    </div>
                    <div className="p-3 rounded bg-[#050608] border border-white/10">
                      <span className="text-[10px] text-[#A5ACB5] block uppercase">Conversions</span>
                      <span className="text-xl text-[#C9A45C] font-bold">{selectedInfluencer.conversions}</span>
                    </div>
                  </div>
                </div>

                {/* Traffic Sources & Geographic Breakdown Grids */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Traffic Sources */}
                  <div>
                    <h4 className="font-serif text-lg text-[#F4F0E8] mb-4">Traffic Channel Sources</h4>
                    <div className="space-y-3 font-mono text-xs">
                      {selectedInfluencer.trafficSources.map((src) => (
                        <div key={src.name} className="flex items-center justify-between p-3 rounded bg-[#050608] border border-white/5">
                          <span className="text-[#A5ACB5]">{src.name}</span>
                          <div className="flex items-center gap-3">
                            <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                              <div className="h-full bg-[#C9A45C]" style={{ width: `${src.percentage}%` }} />
                            </div>
                            <span className="text-[#E4C77A] font-bold w-8 text-right">{src.percentage}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Geographic Breakdown */}
                  <div>
                    <h4 className="font-serif text-lg text-[#F4F0E8] mb-4">Geographic Visitor Breakdown</h4>
                    <div className="space-y-3 font-mono text-xs">
                      {selectedInfluencer.geoBreakdown.map((geo) => (
                        <div key={geo.country} className="flex items-center justify-between p-3 rounded bg-[#050608] border border-white/5">
                          <span className="text-[#A5ACB5]">{geo.country}</span>
                          <div className="flex items-center gap-3">
                            <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                              <div className="h-full bg-[#E4C77A]" style={{ width: `${geo.percentage}%` }} />
                            </div>
                            <span className="text-[#E4C77A] font-bold w-8 text-right">{geo.percentage}%</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 4. Attribution Funnel Tab */}
          {activeTab === 'funnel' && (
            <div className="space-y-8">
              <div>
                <span className="text-xs font-mono text-[#C9A45C] tracking-[0.3em] uppercase">
                  Attribution Intelligence Engine
                </span>
                <h2 className="font-serif text-3xl text-[#F4F0E8] font-light">
                  CONVERSION FUNNEL ANALYTICS
                </h2>
              </div>

              <div className="glass-panel-gold p-8 rounded-sm space-y-6">
                <p className="text-xs font-mono text-[#A5ACB5]">
                  End-to-End Visitor Journey Progression for Campaign: <strong className="text-[#E4C77A]">{selectedInfluencer.name}</strong>
                </p>

                <div className="space-y-4">
                  {funnelData.map((step, idx) => (
                    <div key={step.stage} className="p-4 rounded bg-[#050608] border border-white/10 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="w-8 h-8 rounded-full bg-[#C9A45C]/20 border border-[#C9A45C] text-[#E4C77A] flex items-center justify-center font-mono font-bold text-xs">
                          0{idx + 1}
                        </span>
                        <div>
                          <span className="font-serif text-lg text-[#F4F0E8]">{step.stage}</span>
                          <span className="text-[10px] font-mono text-[#A5ACB5] block">Stage Progression Benchmark</span>
                        </div>
                      </div>

                      <div className="text-right font-mono">
                        <span className="text-xl text-[#E4C77A] font-bold">{step.count.toLocaleString()} Visitors</span>
                        <span className="text-xs text-[#C9A45C] block">({step.pct}% of top)</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 5. Visitor Journey Trace Tab */}
          {activeTab === 'journey' && (
            <div className="space-y-8">
              <div>
                <span className="text-xs font-mono text-[#C9A45C] tracking-[0.3em] uppercase">
                  Session Micro-Path Inspector
                </span>
                <h2 className="font-serif text-3xl text-[#F4F0E8] font-light">
                  VISITOR JOURNEY TRACE
                </h2>
              </div>

              <div className="glass-panel-gold p-8 rounded-sm space-y-8">
                {/* Session Selector */}
                <div className="flex items-center gap-3 overflow-x-auto pb-2">
                  {sessions.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSessionId(s.id)}
                      className={`px-3.5 py-2 rounded font-mono text-xs transition-all ${
                        selectedSession?.id === s.id
                          ? 'bg-[#C9A45C] text-[#050608] font-bold'
                          : 'bg-[#07111F] text-[#A5ACB5] border border-white/10'
                      }`}
                    >
                      {s.id} ({s.country})
                    </button>
                  ))}
                </div>

                {selectedSession && (
                  <div className="space-y-6 border-t border-white/10 pt-6">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded bg-[#050608] border border-white/5 font-mono text-xs">
                      <div>
                        <span className="text-[10px] text-[#A5ACB5] uppercase">Session ID</span>
                        <p className="text-[#E4C77A] font-bold">{selectedSession.id}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#A5ACB5] uppercase">Geographic Location</span>
                        <p className="text-[#F4F0E8] font-bold">{selectedSession.country}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#A5ACB5] uppercase">Attributed Referral</span>
                        <p className="text-[#C9A45C] font-bold">{selectedSession.influencerName}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-[#A5ACB5] uppercase">Conversion Status</span>
                        <p className={selectedSession.converted ? 'text-emerald-400 font-bold' : 'text-yellow-400'}>
                          {selectedSession.converted ? 'CONVERTED (PAID)' : 'ACTIVE IN-PROGRESS'}
                        </p>
                      </div>
                    </div>

                    {/* Step by Step Timeline */}
                    <div>
                      <h4 className="font-serif text-xl text-[#F4F0E8] mb-4">Clickstream Journey Pathway</h4>
                      <div className="space-y-3 font-mono text-xs">
                        {selectedSession.journey.map((step, idx) => (
                          <div key={idx} className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-[#07111F] border border-[#C9A45C] text-[#C9A45C] flex items-center justify-center text-xs shrink-0">
                              {idx + 1}
                            </div>
                            <div className="p-3 rounded bg-[#050608] border border-white/5 flex-1 flex items-center justify-between">
                              <span className="text-[#F4F0E8] font-semibold">{step}</span>
                              <span className="text-[10px] text-[#A5ACB5]">+00:14s elapsed</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
