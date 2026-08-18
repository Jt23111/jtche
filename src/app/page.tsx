"use client";

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Loader } from '@/components/Loader';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { WhatIsTheBot } from '@/components/WhatIsTheBot';
import { HowItWorks } from '@/components/HowItWorks';
import { PerformanceSection } from '@/components/PerformanceSection';
import { ProductDelivery } from '@/components/ProductDelivery';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { TrustSection } from '@/components/TrustSection';
import { WhoAreWe } from '@/components/WhoAreWe';
import { FAQSection } from '@/components/FAQSection';
import { FinalCTA } from '@/components/FinalCTA';
import { Footer } from '@/components/Footer';
import { AccessModal } from '@/components/AccessModal';
import { ShieldCheck, X } from 'lucide-react';
import { useAttribution } from '@/context/AttributionContext';

export default function HomePage() {
  const [loading, setLoading] = useState(true);
  const [accessModalOpen, setAccessModalOpen] = useState(false);
  const [welcomeToast, setWelcomeToast] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const { activeAttribution } = useAttribution();

  useEffect(() => {
    const refWelcome = searchParams.get('ref_welcome');
    if (refWelcome) {
      setWelcomeToast(decodeURIComponent(refWelcome));
      const timer = setTimeout(() => setWelcomeToast(null), 6000);
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-[#050608] text-[#F4F0E8] font-sans selection:bg-[#C9A45C] selection:text-[#050608]">
      {/* 2-4 Second Luxury Opening Loader Sequence */}
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {/* Referral Welcome Toast */}
      {welcomeToast && (
        <div className="fixed top-20 right-6 z-50 p-4 rounded-sm bg-[#07111F]/95 border border-[#C9A45C] text-[#E4C77A] text-xs font-mono shadow-[0_0_30px_rgba(201,164,92,0.4)] flex items-center gap-3 animate-slideIn">
          <ShieldCheck className="w-5 h-5 text-[#C9A45C]" />
          <div>
            <span className="font-bold block">VIP REFERRAL ACTIVATED</span>
            <span className="text-[#A5ACB5]">Welcome via {welcomeToast}&apos;s Invitation Link</span>
          </div>
          <button
            onClick={() => setWelcomeToast(null)}
            className="ml-4 text-[#A5ACB5] hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Luxury Navigation Bar */}
      <Navbar onRequestAccess={() => setAccessModalOpen(true)} />

      {/* Main Content Layer - Optimized for 60/120fps Entrance */}
      <main className={`gpu-layer transition-opacity duration-700 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        {/* 100vh Hero Section */}
        <Hero onRequestAccess={() => setAccessModalOpen(true)} isReady={!loading} />

        {/* Core Architecture Section */}
        <WhatIsTheBot />

        {/* How It Works Horizontal Luxury Storytelling */}
        <HowItWorks onRequestAccess={() => setAccessModalOpen(true)} />

        {/* Institutional Performance Analytics Section */}
        <PerformanceSection />

        {/* Pendrive Hardware Delivery Section */}
        <ProductDelivery onRequestAccess={() => setAccessModalOpen(true)} />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* Trust & Ratings Pillars Section */}
        <TrustSection />

        {/* Who Are We Company Manifesto */}
        <WhoAreWe />

        {/* FAQ Accordion Section */}
        <FAQSection />

        {/* Final Call to Action */}
        <FinalCTA onRequestAccess={() => setAccessModalOpen(true)} />

        {/* Footer */}
        <Footer />
      </main>

      {/* Request Access Application Modal */}
      <AccessModal
        isOpen={accessModalOpen}
        onClose={() => setAccessModalOpen(false)}
      />
    </div>
  );
}
