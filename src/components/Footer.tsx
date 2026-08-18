"use client";

import React from 'react';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050608] border-t border-white/10 text-[#A5ACB5] pt-16 pb-12 font-sans text-xs">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#050608] border border-[#C9A45C] flex items-center justify-center">
                <svg className="w-4 h-4 text-[#C9A45C]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                  <path d="M 50 12 L 88 88 L 12 88 Z M 50 32 L 74 78 L 26 78 Z" strokeWidth="2.5" />
                </svg>
              </div>
              <span className="font-serif text-xl tracking-[0.2em] font-light text-[#F4F0E8]">
                AUREUS <span className="text-[#C9A45C]">PRIVÉ</span>
              </span>
            </Link>
            <p className="text-xs text-[#A5ACB5]/70 max-w-sm font-light leading-relaxed">
              The Private Intelligence Engine for Modern Traders. Non-custodial quantitative strategy execution, high-frequency order routing, and deterministic risk guards.
            </p>

            {/* Social Icons ONLY Twitter/X and LinkedIn */}
            <div className="flex items-center space-x-4 pt-2 text-[#F4F0E8]">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded bg-[#07111F] border border-white/10 hover:border-[#C9A45C] hover:text-[#C9A45C] transition-all"
                aria-label="X / Twitter"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded bg-[#07111F] border border-white/10 hover:border-[#C9A45C] hover:text-[#C9A45C] transition-all"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 flex flex-col space-y-2.5 font-mono text-[11px] uppercase tracking-wider">
            <span className="text-[#F4F0E8] font-bold mb-2">Platform</span>
            <Link href="#technology" className="hover:text-[#C9A45C] transition-colors">Technology</Link>
            <Link href="#how-it-works" className="hover:text-[#C9A45C] transition-colors">How It Works</Link>
            <Link href="#performance" className="hover:text-[#C9A45C] transition-colors">Performance</Link>
            <Link href="#reviews" className="hover:text-[#C9A45C] transition-colors">Reviews</Link>
            <Link href="#about" className="hover:text-[#C9A45C] transition-colors">About Us</Link>
            <Link href="#faq" className="hover:text-[#C9A45C] transition-colors">FAQ</Link>
          </div>

          {/* Portals & Legal */}
          <div className="md:col-span-4 flex flex-col space-y-2.5 font-mono text-[11px] uppercase tracking-wider">
            <span className="text-[#F4F0E8] font-bold mb-2">Dedicated Portals</span>
            <Link href="/referrals" className="text-[#C9A45C] hover:underline">Referral & Affiliates Portal</Link>
            <Link href="/admin" className="text-[#C9A45C] hover:underline">Admin Intelligence Command Center</Link>
            <span className="text-[#F4F0E8] font-bold pt-3 mb-1">Legal & Compliance</span>
            <Link href="#risk-disclosure" className="hover:text-[#C9A45C] transition-colors">Risk Disclosure Statement</Link>
            <Link href="#privacy" className="hover:text-[#C9A45C] transition-colors">Privacy Policy</Link>
            <Link href="#terms" className="hover:text-[#C9A45C] transition-colors">Terms of Service</Link>
          </div>
        </div>

        {/* Mandatory Visible Risk Disclosure Notice */}
        <div id="risk-disclosure" className="mt-8 p-5 rounded bg-[#07111F]/90 border border-yellow-500/20 text-[#A5ACB5]/80 text-[11px] font-mono leading-relaxed">
          <div className="flex items-center gap-2 text-[#E4C77A] font-bold uppercase mb-1">
            <AlertTriangle className="w-4 h-4 text-yellow-500" />
            <span>MANDATORY RISK DISCLOSURE STATEMENT</span>
          </div>
          Trading financial instruments, cryptocurrencies, equities, and derivative futures carries significant risk of loss and is not suitable for all investors. Aureus Privé is a non-custodial software technology provider. We do not hold client funds, manage pooled assets, or guarantee profit returns. Historical backtested analytics and live audited telemetry are presented for informational purposes only and do not constitute financial advice. Past performance is not indicative of future results.
        </div>

        {/* Copyright Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-[#A5ACB5]/50">
          <span>© 2026 Aureus Privé Technologies. All rights reserved.</span>
          <span>Colocated in Zurich • London • Singapore</span>
        </div>
      </div>
    </footer>
  );
};
