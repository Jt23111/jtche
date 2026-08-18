"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useAttribution } from '@/context/AttributionContext';
import { Share2, Copy, QrCode, Play, Pause, Download, Plus, Check, ArrowLeft, ExternalLink, ShieldCheck } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export default function ReferralsPortalPage() {
  const { campaigns, influencers, addCampaign, toggleCampaignStatus } = useAttribution();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeQrCode, setActiveQrCode] = useState<string | null>(null);

  // New campaign modal
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newInfluencerName, setNewInfluencerName] = useState('Alex Morgan');
  const [newCode, setNewCode] = useState('alex-summer-2026');
  const [newCampaignName, setNewCampaignName] = useState('Summer High-Yield Spotlight');

  const handleCopy = (code: string, id: string) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://aureusprive.com';
    const link = `${origin}/r/${code}`;
    navigator.clipboard.writeText(link);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCode && newCampaignName) {
      addCampaign(newInfluencerName, newCode.toLowerCase(), newCampaignName);
      setShowCreateModal(false);
      setNewCode('');
      setNewCampaignName('');
    }
  };

  const exportDataJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(campaigns, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `aureus_referrals_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <main className="min-h-screen bg-[#050608] text-[#F4F0E8] font-sans pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header Navigation Bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="p-2 rounded bg-[#07111F] border border-white/10 text-[#A5ACB5] hover:text-[#E4C77A] transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <span className="text-[10px] font-mono text-[#C9A45C] tracking-widest uppercase">
                Dedicated Management Portal
              </span>
              <h1 className="font-serif text-2xl sm:text-4xl text-[#F4F0E8] font-light">
                REFERRAL LINK CLICKS PORTAL
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={exportDataJSON}
              className="px-4 py-2.5 rounded bg-[#07111F] border border-white/10 text-xs font-mono text-[#A5ACB5] hover:text-[#F4F0E8] transition-colors flex items-center gap-2"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Data</span>
            </button>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2.5 rounded bg-gradient-to-r from-[#E4C77A] to-[#C9A45C] text-[#050608] text-xs font-mono font-bold tracking-wider uppercase shadow-[0_0_15px_rgba(201,164,92,0.3)] hover:shadow-[0_0_25px_rgba(201,164,92,0.6)] transition-all flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Generate New Link</span>
            </button>
          </div>
        </div>

        {/* Portal Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <div className="glass-panel p-6 rounded-sm border-l-2 border-l-[#C9A45C]">
            <span className="text-[10px] font-mono text-[#A5ACB5] uppercase">Total Active Referral Links</span>
            <p className="font-serif text-3xl text-[#F4F0E8] mt-1">{campaigns.length}</p>
          </div>
          <div className="glass-panel p-6 rounded-sm border-l-2 border-l-[#E4C77A]">
            <span className="text-[10px] font-mono text-[#A5ACB5] uppercase">Aggregated Referral Clicks</span>
            <p className="font-serif text-3xl text-[#E4C77A] mt-1">
              {campaigns.reduce((acc, c) => acc + c.clicks, 0).toLocaleString()}
            </p>
          </div>
          <div className="glass-panel p-6 rounded-sm border-l-2 border-l-[#96773B]">
            <span className="text-[10px] font-mono text-[#A5ACB5] uppercase">Attributed Conversions</span>
            <p className="font-serif text-3xl text-[#F4F0E8] mt-1">
              {campaigns.reduce((acc, c) => acc + c.conversions, 0)}
            </p>
          </div>
        </div>

        {/* Referral Links Table */}
        <div className="glass-panel-gold rounded-sm overflow-hidden p-6">
          <h2 className="font-serif text-xl text-[#F4F0E8] mb-6 font-normal flex items-center gap-2">
            <Share2 className="w-5 h-5 text-[#C9A45C]" />
            Active Campaigns & Influencer Custom Links
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-mono">
              <thead>
                <tr className="border-b border-white/10 text-[#A5ACB5]">
                  <th className="py-3 px-4 uppercase">Influencer</th>
                  <th className="py-3 px-4 uppercase">Campaign</th>
                  <th className="py-3 px-4 uppercase">Custom Endpoint Link</th>
                  <th className="py-3 px-4 uppercase">Status</th>
                  <th className="py-3 px-4 uppercase text-right">Clicks</th>
                  <th className="py-3 px-4 uppercase text-right">Conversions</th>
                  <th className="py-3 px-4 uppercase text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-[#F4F0E8]">
                {campaigns.map((camp) => (
                  <tr key={camp.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 px-4 font-semibold text-[#E4C77A]">
                      {camp.influencerName}
                    </td>
                    <td className="py-4 px-4 text-[#A5ACB5]">{camp.campaignName}</td>
                    <td className="py-4 px-4 font-mono text-[11px] text-[#C9A45C]">
                      /r/{camp.code}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] ${
                          camp.status === 'ACTIVE'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                        }`}
                      >
                        {camp.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right font-bold">{camp.clicks.toLocaleString()}</td>
                    <td className="py-4 px-4 text-right font-bold text-[#E4C77A]">{camp.conversions}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-center space-x-2">
                        {/* Copy Link Button */}
                        <button
                          onClick={() => handleCopy(camp.code, camp.id)}
                          className="px-2.5 py-1 rounded bg-[#07111F] border border-white/10 hover:border-[#C9A45C] text-[#A5ACB5] hover:text-[#E4C77A] transition-all flex items-center gap-1"
                          title="Copy Link"
                        >
                          {copiedId === camp.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedId === camp.id ? 'Copied' : 'Copy'}</span>
                        </button>

                        {/* QR Code Button */}
                        <button
                          onClick={() => setActiveQrCode(camp.code)}
                          className="p-1.5 rounded bg-[#07111F] border border-white/10 hover:border-[#C9A45C] text-[#A5ACB5] hover:text-[#E4C77A] transition-all"
                          title="Generate QR Code"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                        </button>

                        {/* Pause/Play Toggle */}
                        <button
                          onClick={() => toggleCampaignStatus(camp.id)}
                          className="p-1.5 rounded bg-[#07111F] border border-white/10 hover:border-[#C9A45C] text-[#A5ACB5] hover:text-[#E4C77A] transition-all"
                          title="Toggle Status"
                        >
                          {camp.status === 'ACTIVE' ? <Pause className="w-3.5 h-3.5 text-yellow-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {activeQrCode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-panel-gold p-8 rounded-sm max-w-sm w-full text-center text-[#F4F0E8]">
            <h3 className="font-serif text-2xl">CAMPAIGN QR CODE</h3>
            <p className="text-xs font-mono text-[#C9A45C] mt-1 mb-6">/r/{activeQrCode}</p>
            <div className="bg-white p-4 rounded-sm inline-block shadow-lg mb-6">
              {/* Simulated QR Code SVG graphic */}
              <svg className="w-44 h-44 text-black" viewBox="0 0 100 100" fill="currentColor">
                <rect x="10" y="10" width="25" height="25" fill="#000" />
                <rect x="15" y="15" width="15" height="15" fill="#fff" />
                <rect x="18" y="18" width="9" height="9" fill="#000" />

                <rect x="65" y="10" width="25" height="25" fill="#000" />
                <rect x="70" y="15" width="15" height="15" fill="#fff" />
                <rect x="73" y="18" width="9" height="9" fill="#000" />

                <rect x="10" y="65" width="25" height="25" fill="#000" />
                <rect x="15" y="70" width="15" height="15" fill="#fff" />
                <rect x="18" y="73" width="9" height="9" fill="#000" />

                {/* Random QR data points */}
                <rect x="42" y="12" width="6" height="6" fill="#000" />
                <rect x="50" y="20" width="6" height="6" fill="#000" />
                <rect x="40" y="40" width="20" height="20" fill="#000" />
                <rect x="68" y="65" width="8" height="8" fill="#000" />
                <rect x="80" y="80" width="10" height="10" fill="#000" />
                <rect x="45" y="75" width="12" height="12" fill="#000" />
              </svg>
            </div>
            <button
              onClick={() => setActiveQrCode(null)}
              className="w-full py-2.5 rounded bg-[#C9A45C] text-[#050608] font-mono text-xs uppercase font-bold"
            >
              Close Window
            </button>
          </div>
        </div>
      )}

      {/* Create New Link Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass-panel-gold p-8 rounded-sm max-w-md w-full text-[#F4F0E8]">
            <h3 className="font-serif text-2xl text-[#F4F0E8] mb-4">GENERATE INFLUENCER LINK</h3>
            <form onSubmit={handleCreate} className="space-y-4 text-xs font-mono">
              <div>
                <label className="block text-[#A5ACB5] uppercase mb-1">Select Influencer</label>
                <select
                  value={newInfluencerName}
                  onChange={(e) => setNewInfluencerName(e.target.value)}
                  className="w-full p-2.5 rounded bg-[#050608] border border-white/10 text-[#F4F0E8]"
                >
                  {influencers.map((inf) => (
                    <option key={inf.id} value={inf.name}>{inf.name} ({inf.channel})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[#A5ACB5] uppercase mb-1">Campaign Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Q3 Wealth Series"
                  value={newCampaignName}
                  onChange={(e) => setNewCampaignName(e.target.value)}
                  className="w-full p-2.5 rounded bg-[#050608] border border-white/10 text-[#F4F0E8]"
                />
              </div>

              <div>
                <label className="block text-[#A5ACB5] uppercase mb-1">Custom Code (/r/code)</label>
                <input
                  type="text"
                  required
                  placeholder="alex-q3-wealth"
                  value={newCode}
                  onChange={(e) => setNewCode(e.target.value)}
                  className="w-full p-2.5 rounded bg-[#050608] border border-white/10 text-[#F4F0E8]"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded bg-white/5 text-[#A5ACB5]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded bg-[#C9A45C] text-[#050608] font-bold uppercase"
                >
                  Create Referral Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
