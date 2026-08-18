export interface Influencer {
  id: string;
  name: string;
  code: string;
  avatar: string;
  channel: 'YouTube' | 'X/Twitter' | 'LinkedIn' | 'Instagram' | 'Telegram' | 'Direct';
  visits: number;
  uniqueVisitors: number;
  signups: number;
  ctaClicks: number;
  conversions: number;
  revenue: number;
  trafficSources: { name: string; percentage: number }[];
  geoBreakdown: { country: string; percentage: number }[];
}

export interface ReferralCampaign {
  id: string;
  influencerId: string;
  influencerName: string;
  code: string;
  campaignName: string;
  createdAt: string;
  status: 'ACTIVE' | 'PAUSED' | 'ARCHIVED';
  clicks: number;
  conversions: number;
  conversionRate: number;
}

export interface VisitorSession {
  id: string;
  timestamp: string;
  country: string;
  device: 'Desktop' | 'Mobile' | 'Tablet';
  referralCode?: string;
  influencerName?: string;
  activePage: string;
  duration: string;
  journey: string[];
  converted: boolean;
}

export interface FunnelStep {
  stage: string;
  visitors: number;
  conversionFromPrev: number;
}

export interface PerformanceFilter {
  timeframe: '7D' | '30D' | '90D' | '1Y' | 'ALL';
  metric: 'returns' | 'alpha' | 'drawdown' | 'latency';
}

export interface PerformanceDataPoint {
  date: string;
  value: number;
  benchmark: number;
}
