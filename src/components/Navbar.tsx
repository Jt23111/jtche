"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Shield, KeyRound, LayoutDashboard, Share2 } from 'lucide-react';
import { useAttribution } from '@/context/AttributionContext';

export const Navbar: React.FC<{ onRequestAccess: () => void }> = ({ onRequestAccess }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { activeAttribution } = useAttribution();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? 'bg-[#050A14]/85 backdrop-blur-xl border-b border-[#C9A45C]/20 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
        : 'bg-transparent py-6 border-b border-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-sm bg-gradient-to-br from-[#E4C77A] via-[#C9A45C] to-[#96773B] p-[1px] shadow-[0_0_15px_rgba(201,164,92,0.2)] group-hover:shadow-[0_0_25px_rgba(201,164,92,0.4)] transition-all">
            <div className="w-full h-full bg-[#050608] flex items-center justify-center">
              <svg className="w-5 h-5 text-[#C9A45C]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
                <path d="M 50 12 L 88 88 L 12 88 Z M 50 32 L 74 78 L 26 78 Z" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="50" cy="52" r="5" fill="#E4C77A" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl tracking-[0.2em] font-light text-[#F4F0E8] group-hover:text-[#E4C77A] transition-colors">
              AUREUS <span className="text-[#C9A45C] font-normal">PRIVÉ</span>
            </span>
            <span className="text-[9px] font-mono tracking-[0.3em] text-[#A5ACB5]/60 -mt-1 uppercase">
              Private Intelligence
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-8 text-xs font-mono tracking-widest text-[#A5ACB5]">
          <Link href="#technology" className="hover:text-[#E4C77A] transition-colors uppercase py-1 relative group">
            Technology
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C9A45C] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="#how-it-works" className="hover:text-[#E4C77A] transition-colors uppercase py-1 relative group">
            How It Works
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C9A45C] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="#performance" className="hover:text-[#E4C77A] transition-colors uppercase py-1 relative group">
            Performance
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C9A45C] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="#reviews" className="hover:text-[#E4C77A] transition-colors uppercase py-1 relative group">
            Reviews
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C9A45C] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="#about" className="hover:text-[#E4C77A] transition-colors uppercase py-1 relative group">
            About
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C9A45C] transition-all duration-300 group-hover:w-full" />
          </Link>
          <Link href="#faq" className="hover:text-[#E4C77A] transition-colors uppercase py-1 relative group">
            FAQ
            <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C9A45C] transition-all duration-300 group-hover:w-full" />
          </Link>
        </div>

        {/* Dedicated Portal Quick-Links */}
        <Link
          href="/referrals"
          className="flex items-center gap-1 text-[11px] font-mono tracking-wider text-[#A5ACB5] hover:text-[#C9A45C] transition-colors py-1"
          title="Referrals Portal"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Referrals</span>
        </Link>

        {/* ONLY Twitter/X and LinkedIn Social Icons */}
        <div className="flex items-center space-x-3 text-[#A5ACB5] border-l border-white/10 pl-4">
          {/* X / Twitter */}
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E4C77A] transition-colors p-1"
            aria-label="Twitter/X"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#E4C77A] transition-colors p-1"
            aria-label="LinkedIn"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </a>
        </div>

        {/* LOGIN */}
        <button
          onClick={onRequestAccess}
          className="text-xs font-mono tracking-widest text-[#F4F0E8] hover:text-[#C9A45C] transition-colors py-2 px-3 uppercase"
        >
          Login
        </button>

        {/* GET STARTED Gold Button */}
        <button
          onClick={onRequestAccess}
          className="relative group overflow-hidden px-5 py-2.5 rounded-sm bg-gradient-to-r from-[#E4C77A] via-[#C9A45C] to-[#96773B] text-[#050608] text-xs font-mono font-semibold uppercase tracking-widest shadow-[0_0_20px_rgba(201,164,92,0.3)] hover:shadow-[0_0_30px_rgba(201,164,92,0.6)] transition-all duration-300 transform hover:-translate-y-0.5"
        >
          <span className="relative z-10 flex items-center gap-2">
            Get Started
            <span className="group-hover:translate-x-1 transition-transform">➔</span>
          </span>
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        </button>
      </div>

      {/* Mobile Menu Button */}
      <div className="flex items-center gap-3 lg:hidden">
        <button
          onClick={onRequestAccess}
          className="px-3 py-1.5 rounded-sm bg-[#C9A45C] text-[#050608] text-[11px] font-mono uppercase font-bold tracking-wider"
        >
          Access
        </button>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-[#F4F0E8] hover:text-[#C9A45C] p-2 focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {
        mobileMenuOpen && (
          <div className="lg:hidden bg-[#07111F]/95 backdrop-blur-2xl border-b border-[#C9A45C]/30 px-6 py-6 transition-all animate-fadeIn">
            <div className="flex flex-col space-y-4 text-sm font-mono tracking-widest text-[#F4F0E8]">
              <Link
                href="#technology"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#C9A45C] py-2 border-b border-white/5"
              >
                Technology
              </Link>
              <Link
                href="#how-it-works"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#C9A45C] py-2 border-b border-white/5"
              >
                How It Works
              </Link>
              <Link
                href="#performance"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#C9A45C] py-2 border-b border-white/5"
              >
                Performance
              </Link>
              <Link
                href="#reviews"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#C9A45C] py-2 border-b border-white/5"
              >
                Reviews
              </Link>
              <Link
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#C9A45C] py-2 border-b border-white/5"
              >
                About
              </Link>
              <Link
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#C9A45C] py-2 border-b border-white/5"
              >
                FAQ
              </Link>
              <div className="flex items-center space-x-6 pt-4 text-[#A5ACB5]">
                <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter/X">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        )
      }
    </nav >
  );
};
