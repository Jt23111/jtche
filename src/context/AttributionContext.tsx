"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Influencer, ReferralCampaign, VisitorSession } from '@/types';

interface AttributionContextType {
  activeAttribution: { code: string; influencerName: string; source: string } | null;
  setAttribution: (code: string, influencerName: string, source?: string) => void;
  influencers: Influencer[];
  campaigns: ReferralCampaign[];
  sessions: VisitorSession[];
  addCampaign: (influencerName: string, code: string, campaignName: string) => ReferralCampaign;
  toggleCampaignStatus: (id: string) => void;
  todayStats: {
    visitors: number;
    uniqueVisitors: number;
    sessions: number;
    referralClicks: number;
    signups: number;
    conversions: number;
    conversionRate: number;
  };
}

const initialInfluencers: Influencer[] = [
  {
    id: 'alex',
    name: 'Alex Morgan',
    code: 'alex',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    channel: 'YouTube',
    visits: 12421,
    uniqueVisitors: 9832,
    signups: 812,
    ctaClicks: 391,
    conversions: 92,
    revenue: 414000,
    trafficSources: [
      { name: 'YouTube', percentage: 41 },
      { name: 'X/Twitter', percentage: 32 },
      { name: 'LinkedIn', percentage: 18 },
      { name: 'Direct', percentage: 9 }
    ],
    geoBreakdown: [
      { country: 'India', percentage: 41 },
      { country: 'UAE', percentage: 21 },
      { country: 'UK', percentage: 14 },
      { country: 'Singapore', percentage: 9 },
      { country: 'USA', percentage: 8 },
      { country: 'Other', percentage: 7 }
    ]
  },
  {
    id: 'david',
    name: 'David Vance',
    code: 'david',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    channel: 'LinkedIn',
    visits: 8291,
    uniqueVisitors: 6421,
    signups: 533,
    ctaClicks: 281,
    conversions: 61,
    revenue: 274500,
    trafficSources: [
      { name: 'LinkedIn', percentage: 55 },
      { name: 'Direct', percentage: 22 },
      { name: 'X/Twitter', percentage: 15 },
      { name: 'YouTube', percentage: 8 }
    ],
    geoBreakdown: [
      { country: 'UK', percentage: 35 },
      { country: 'USA', percentage: 28 },
      { country: 'UAE', percentage: 18 },
      { country: 'Singapore', percentage: 12 },
      { country: 'Other', percentage: 7 }
    ]
  },
  {
    id: 'sarah',
    name: 'Sarah Jenkins',
    code: 'sarah',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    channel: 'X/Twitter',
    visits: 15821,
    uniqueVisitors: 11203,
    signups: 1021,
    ctaClicks: 492,
    conversions: 121,
    revenue: 544500,
    trafficSources: [
      { name: 'X/Twitter', percentage: 62 },
      { name: 'YouTube', percentage: 20 },
      { name: 'LinkedIn', percentage: 12 },
      { name: 'Direct', percentage: 6 }
    ],
    geoBreakdown: [
      { country: 'USA', percentage: 38 },
      { country: 'UAE', percentage: 24 },
      { country: 'Singapore', percentage: 15 },
      { country: 'UK', percentage: 13 },
      { country: 'Other', percentage: 10 }
    ]
  },
  {
    id: 'michael',
    name: 'Michael Thorne',
    code: 'michael',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    channel: 'Direct',
    visits: 6410,
    uniqueVisitors: 4910,
    signups: 412,
    ctaClicks: 210,
    conversions: 48,
    revenue: 216000,
    trafficSources: [
      { name: 'Direct', percentage: 48 },
      { name: 'LinkedIn', percentage: 30 },
      { name: 'X/Twitter', percentage: 14 },
      { name: 'YouTube', percentage: 8 }
    ],
    geoBreakdown: [
      { country: 'Singapore', percentage: 32 },
      { country: 'UAE', percentage: 29 },
      { country: 'UK', percentage: 19 },
      { country: 'USA', percentage: 12 },
      { country: 'Other', percentage: 8 }
    ]
  }
];

const initialCampaigns: ReferralCampaign[] = [
  {
    id: 'camp-1',
    influencerId: 'alex',
    influencerName: 'Alex Morgan',
    code: 'alex-august',
    campaignName: 'August Private VIP Launch',
    createdAt: '2026-08-01',
    status: 'ACTIVE',
    clicks: 12421,
    conversions: 92,
    conversionRate: 11.33
  },
  {
    id: 'camp-2',
    influencerId: 'sarah',
    influencerName: 'Sarah Jenkins',
    code: 'sarah-crypto',
    campaignName: 'Quant Alpha Spotlight',
    createdAt: '2026-08-05',
    status: 'ACTIVE',
    clicks: 15821,
    conversions: 121,
    conversionRate: 11.85
  },
  {
    id: 'camp-3',
    influencerId: 'david',
    influencerName: 'David Vance',
    code: 'david-wealth',
    campaignName: 'Institutional Wealth Series',
    createdAt: '2026-08-08',
    status: 'ACTIVE',
    clicks: 8291,
    conversions: 61,
    conversionRate: 11.44
  }
];

const initialSessions: VisitorSession[] = [
  {
    id: 'vis-92831',
    timestamp: 'Just now',
    country: 'India',
    device: 'Mobile',
    referralCode: 'alex',
    influencerName: 'Alex Morgan',
    activePage: 'Pricing',
    duration: '02:14',
    journey: ['Referral /r/alex', 'Homepage', 'Hero Video', 'How It Works', 'Testimonials', 'Pricing', 'Signup Request'],
    converted: true
  },
  {
    id: 'vis-92832',
    timestamp: '1 min ago',
    country: 'UAE',
    device: 'Desktop',
    referralCode: 'sarah',
    influencerName: 'Sarah Jenkins',
    activePage: 'How It Works',
    duration: '00:42',
    journey: ['Referral /r/sarah', 'Homepage', 'Hero Video', 'How It Works'],
    converted: false
  },
  {
    id: 'vis-92833',
    timestamp: '2 mins ago',
    country: 'UK',
    device: 'Desktop',
    referralCode: 'david',
    influencerName: 'David Vance',
    activePage: 'Performance',
    duration: '03:55',
    journey: ['Referral /r/david', 'Homepage', 'Performance Chart', 'Trust Pillars'],
    converted: false
  },
  {
    id: 'vis-92834',
    timestamp: '3 mins ago',
    country: 'Singapore',
    device: 'Mobile',
    referralCode: 'alex',
    influencerName: 'Alex Morgan',
    activePage: 'Technology',
    duration: '01:10',
    journey: ['Referral /r/alex', 'Homepage', 'Bot Architecture Engine'],
    converted: false
  },
  {
    id: 'vis-92835',
    timestamp: '5 mins ago',
    country: 'USA',
    device: 'Desktop',
    referralCode: 'michael',
    influencerName: 'Michael Thorne',
    activePage: 'Final CTA',
    duration: '04:12',
    journey: ['Referral /r/michael', 'Homepage', 'Product Delivery', 'FAQ', 'Request Access Modal'],
    converted: true
  }
];

const AttributionContext = createContext<AttributionContextType | undefined>(undefined);

export const AttributionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeAttribution, setActiveAttributionState] = useState<{ code: string; influencerName: string; source: string } | null>(null);
  const [influencers] = useState<Influencer[]>(initialInfluencers);
  const [campaigns, setCampaigns] = useState<ReferralCampaign[]>(initialCampaigns);
  const [sessions, setSessions] = useState<VisitorSession[]>(initialSessions);

  useEffect(() => {
    // Check localStorage for existing referral attribution
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('aureus_affiliate_id');
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setActiveAttributionState(parsed);
        } catch {
          // ignore error
        }
      }
    }
  }, []);

  const setAttribution = (code: string, influencerName: string, source: string = 'Referral Link') => {
    const payload = { code, influencerName, source };
    setActiveAttributionState(payload);
    if (typeof window !== 'undefined') {
      localStorage.setItem('aureus_affiliate_id', JSON.stringify(payload));
      document.cookie = `affiliate_id=${code}; path=/; max-age=2592000; SameSite=Lax`;
    }
  };

  const addCampaign = (influencerName: string, code: string, campaignName: string): ReferralCampaign => {
    const newCamp: ReferralCampaign = {
      id: `camp-${Date.now()}`,
      influencerId: code.toLowerCase(),
      influencerName,
      code,
      campaignName,
      createdAt: new Date().toISOString().split('T')[0],
      status: 'ACTIVE',
      clicks: 0,
      conversions: 0,
      conversionRate: 0
    };
    setCampaigns(prev => [newCamp, ...prev]);
    return newCamp;
  };

  const toggleCampaignStatus = (id: string) => {
    setCampaigns(prev => prev.map(c => c.id === id ? { ...c, status: c.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE' } : c));
  };

  // Live traffic ticker simulation
  useEffect(() => {
    const interval = setInterval(() => {
      const countries = ['India', 'UAE', 'UK', 'Singapore', 'USA', 'Switzerland', 'Japan', 'Germany'];
      const pages = ['Hero', 'How It Works', 'Bot Engine', 'Performance', 'Pricing', 'FAQ', 'Request Access'];
      const infs = initialInfluencers;
      const randomInf = infs[Math.floor(Math.random() * infs.length)];
      const randomCountry = countries[Math.floor(Math.random() * countries.length)];
      const randomPage = pages[Math.floor(Math.random() * pages.length)];
      const randomDevice = Math.random() > 0.4 ? 'Desktop' : 'Mobile';

      const newSession: VisitorSession = {
        id: `vis-${Math.floor(10000 + Math.random() * 90000)}`,
        timestamp: 'Just now',
        country: randomCountry,
        device: randomDevice,
        referralCode: randomInf.code,
        influencerName: randomInf.name,
        activePage: randomPage,
        duration: '00:12',
        journey: [`Referral /r/${randomInf.code}`, 'Homepage', randomPage],
        converted: Math.random() > 0.85
      };

      setSessions(prev => [newSession, ...prev.slice(0, 19)]);
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  const todayStats = {
    visitors: 18291,
    uniqueVisitors: 14822,
    sessions: 21421,
    referralClicks: 8192,
    signups: 821,
    conversions: 121,
    conversionRate: 14.7
  };

  return (
    <AttributionContext.Provider value={{
      activeAttribution,
      setAttribution,
      influencers,
      campaigns,
      sessions,
      addCampaign,
      toggleCampaignStatus,
      todayStats
    }}>
      {children}
    </AttributionContext.Provider>
  );
};

export const useAttribution = () => {
  const context = useContext(AttributionContext);
  if (!context) {
    throw new Error('useAttribution must be used within AttributionProvider');
  }
  return context;
};
