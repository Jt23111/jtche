"use client";

import { useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAttribution } from '@/context/AttributionContext';

export default function ReferralHandlerPage() {
  const params = useParams();
  const router = useRouter();
  const { setAttribution, influencers } = useAttribution();

  useEffect(() => {
    const rawCode = Array.isArray(params.code) ? params.code[0] : params.code;
    if (rawCode) {
      const code = rawCode.toLowerCase();
      const match = influencers.find(i => i.code.toLowerCase() === code || code.startsWith(i.code.toLowerCase()));
      const influencerName = match ? match.name : `Influencer (${code})`;

      // Store attribution state
      setAttribution(code, influencerName, 'Direct Referral Link');

      // Redirect to homepage
      setTimeout(() => {
        router.push('/?ref_welcome=' + encodeURIComponent(influencerName));
      }, 800);
    } else {
      router.push('/');
    }
  }, [params, router, setAttribution, influencers]);

  return (
    <div className="min-h-screen bg-[#050608] flex flex-col items-center justify-center text-[#F4F0E8] font-mono text-xs">
      <div className="w-10 h-10 border-2 border-[#C9A45C] border-t-transparent rounded-full animate-spin mb-4" />
      <p className="tracking-[0.3em] uppercase text-[#C9A45C]">
        SECURE REFERRAL ATTRIBUTION ROUTING...
      </p>
    </div>
  );
}
