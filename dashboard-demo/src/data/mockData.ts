export type CampaignStatus = 'active' | 'paused' | 'ended' | 'draft';

export interface Campaign {
  id: string;
  name: string;
  status: CampaignStatus;
  budget: number;
  spent: number;
  impressions: number;
  clicks: number;
  conversions: number;
  ctr: number;
  roas: number;
  startDate: string;
  endDate: string;
  channel: string;
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
  adSpend: number;
}

export interface PerformanceDataPoint {
  name: string;
  impressions: number;
  clicks: number;
  conversions: number;
}

export interface Material {
  id: string;
  name: string;
  type: 'image' | 'video' | 'banner';
  dimensions: string;
  size: string;
  tags: string[];
  campaigns: number;
  createdAt: string;
  thumbnailColor: string;
  performance: 'high' | 'medium' | 'low';
}

export interface KPIData {
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  icon: string;
  color: string;
  bgColor: string;
}

// --- Revenue Chart Data ---
export const revenueData: RevenueDataPoint[] = [
  { month: 'Mar', revenue: 182000, adSpend: 42000 },
  { month: 'Apr', revenue: 210000, adSpend: 48000 },
  { month: 'May', revenue: 195000, adSpend: 45000 },
  { month: 'Jun', revenue: 265000, adSpend: 58000 },
  { month: 'Jul', revenue: 290000, adSpend: 65000 },
  { month: 'Aug', revenue: 312000, adSpend: 72000 },
  { month: 'Sep', revenue: 278000, adSpend: 61000 },
  { month: 'Oct', revenue: 345000, adSpend: 78000 },
  { month: 'Nov', revenue: 398000, adSpend: 89000 },
  { month: 'Dec', revenue: 465000, adSpend: 102000 },
  { month: 'Jan', revenue: 425000, adSpend: 95000 },
  { month: 'Feb', revenue: 512000, adSpend: 115000 },
];

// --- Campaign Performance Data ---
export const performanceData: PerformanceDataPoint[] = [
  { name: 'Spring Sale', impressions: 420000, clicks: 18900, conversions: 1240 },
  { name: 'Brand Awareness', impressions: 680000, clicks: 12200, conversions: 540 },
  { name: 'Retargeting Q1', impressions: 195000, clicks: 24600, conversions: 2180 },
  { name: 'Product Launch', impressions: 510000, clicks: 31400, conversions: 3290 },
  { name: 'Holiday Push', impressions: 892000, clicks: 43200, conversions: 5840 },
  { name: 'Summer Promo', impressions: 320000, clicks: 15800, conversions: 1670 },
];

// --- Campaigns ---
export const campaigns: Campaign[] = [
  {
    id: 'cmp-001',
    name: 'Spring Mega Sale 2025',
    status: 'active',
    budget: 85000,
    spent: 62400,
    impressions: 4280000,
    clicks: 192600,
    conversions: 12400,
    ctr: 4.5,
    roas: 6.2,
    startDate: '2025-03-01',
    endDate: '2025-03-31',
    channel: 'Google Ads',
  },
  {
    id: 'cmp-002',
    name: 'Brand Awareness Q1',
    status: 'active',
    budget: 120000,
    spent: 88300,
    impressions: 9650000,
    clicks: 289500,
    conversions: 8700,
    ctr: 3.0,
    roas: 4.1,
    startDate: '2025-01-15',
    endDate: '2025-04-15',
    channel: 'Meta Ads',
  },
  {
    id: 'cmp-003',
    name: 'Retargeting High Intent',
    status: 'active',
    budget: 45000,
    spent: 39200,
    impressions: 1820000,
    clicks: 218400,
    conversions: 18600,
    ctr: 12.0,
    roas: 9.8,
    startDate: '2025-02-10',
    endDate: '2025-03-30',
    channel: 'Google Ads',
  },
  {
    id: 'cmp-004',
    name: 'Product Launch — AtriaPro',
    status: 'paused',
    budget: 200000,
    spent: 54800,
    impressions: 3140000,
    clicks: 94200,
    conversions: 5640,
    ctr: 3.0,
    roas: 3.2,
    startDate: '2025-02-01',
    endDate: '2025-04-30',
    channel: 'TikTok Ads',
  },
  {
    id: 'cmp-005',
    name: 'Holiday Season Push',
    status: 'ended',
    budget: 350000,
    spent: 348200,
    impressions: 22400000,
    clicks: 1120000,
    conversions: 89400,
    ctr: 5.0,
    roas: 11.4,
    startDate: '2024-11-20',
    endDate: '2025-01-05',
    channel: 'Meta Ads',
  },
  {
    id: 'cmp-006',
    name: 'B2B Lead Generation',
    status: 'active',
    budget: 60000,
    spent: 24100,
    impressions: 890000,
    clicks: 42300,
    conversions: 2840,
    ctr: 4.75,
    roas: 5.6,
    startDate: '2025-03-05',
    endDate: '2025-05-05',
    channel: 'LinkedIn Ads',
  },
  {
    id: 'cmp-007',
    name: 'Summer Preview Campaign',
    status: 'draft',
    budget: 75000,
    spent: 0,
    impressions: 0,
    clicks: 0,
    conversions: 0,
    ctr: 0,
    roas: 0,
    startDate: '2025-05-01',
    endDate: '2025-06-30',
    channel: 'Google Ads',
  },
  {
    id: 'cmp-008',
    name: 'Mobile App Install Drive',
    status: 'paused',
    budget: 30000,
    spent: 18900,
    impressions: 2100000,
    clicks: 63000,
    conversions: 4200,
    ctr: 3.0,
    roas: 2.8,
    startDate: '2025-01-20',
    endDate: '2025-03-20',
    channel: 'Meta Ads',
  },
];

// --- Materials / Creatives ---
export const materials: Material[] = [
  {
    id: 'mat-001',
    name: 'Spring Sale Hero Banner',
    type: 'banner',
    dimensions: '1200×628',
    size: '245 KB',
    tags: ['spring', 'sale', 'hero'],
    campaigns: 3,
    createdAt: '2025-03-01',
    thumbnailColor: '#FF6B2B',
    performance: 'high',
  },
  {
    id: 'mat-002',
    name: 'Product Showcase Video 30s',
    type: 'video',
    dimensions: '1920×1080',
    size: '18.4 MB',
    tags: ['video', 'product', 'brand'],
    campaigns: 2,
    createdAt: '2025-02-20',
    thumbnailColor: '#6366F1',
    performance: 'high',
  },
  {
    id: 'mat-003',
    name: 'Mobile Square Ad',
    type: 'image',
    dimensions: '1080×1080',
    size: '156 KB',
    tags: ['mobile', 'social', 'square'],
    campaigns: 5,
    createdAt: '2025-02-14',
    thumbnailColor: '#0EA5E9',
    performance: 'medium',
  },
  {
    id: 'mat-004',
    name: 'Holiday Promo Banner Set',
    type: 'banner',
    dimensions: '300×250',
    size: '82 KB',
    tags: ['holiday', 'promo', 'seasonal'],
    campaigns: 1,
    createdAt: '2024-11-15',
    thumbnailColor: '#EC4899',
    performance: 'high',
  },
  {
    id: 'mat-005',
    name: 'Brand Logo Animated',
    type: 'video',
    dimensions: '500×500',
    size: '2.1 MB',
    tags: ['brand', 'logo', 'animated'],
    campaigns: 8,
    createdAt: '2025-01-10',
    thumbnailColor: '#8B5CF6',
    performance: 'medium',
  },
  {
    id: 'mat-006',
    name: 'LinkedIn Sponsored Post',
    type: 'image',
    dimensions: '1200×628',
    size: '198 KB',
    tags: ['linkedin', 'b2b', 'professional'],
    campaigns: 2,
    createdAt: '2025-03-05',
    thumbnailColor: '#0077B5',
    performance: 'medium',
  },
  {
    id: 'mat-007',
    name: 'Retargeting Dynamic Ad',
    type: 'image',
    dimensions: '300×600',
    size: '124 KB',
    tags: ['retargeting', 'dynamic', 'conversion'],
    campaigns: 4,
    createdAt: '2025-02-05',
    thumbnailColor: '#10B981',
    performance: 'high',
  },
  {
    id: 'mat-008',
    name: 'TikTok Vertical Video',
    type: 'video',
    dimensions: '1080×1920',
    size: '24.8 MB',
    tags: ['tiktok', 'vertical', 'social'],
    campaigns: 1,
    createdAt: '2025-02-28',
    thumbnailColor: '#000000',
    performance: 'low',
  },
  {
    id: 'mat-009',
    name: 'Summer Teaser Banner',
    type: 'banner',
    dimensions: '728×90',
    size: '65 KB',
    tags: ['summer', 'teaser', 'leaderboard'],
    campaigns: 0,
    createdAt: '2025-03-10',
    thumbnailColor: '#F59E0B',
    performance: 'medium',
  },
];

// --- Analytics breakdown ---
export const channelBreakdown = [
  { channel: 'Google Ads', spend: 215400, revenue: 1248000, roas: 5.8, impressions: 12400000, conversions: 43200 },
  { channel: 'Meta Ads', spend: 182600, revenue: 894000, roas: 4.9, impressions: 18900000, conversions: 31800 },
  { channel: 'TikTok Ads', spend: 54800, revenue: 175000, roas: 3.2, impressions: 3140000, conversions: 5640 },
  { channel: 'LinkedIn Ads', spend: 24100, revenue: 135000, roas: 5.6, impressions: 890000, conversions: 2840 },
];

export const aiInsights = [
  {
    id: 1,
    type: 'opportunity' as const,
    title: 'Retargeting campaigns outperforming — scale budget',
    description: 'Your retargeting campaigns show 12% CTR vs 3% average. Increasing budget by 30% could yield an estimated +$48K in monthly revenue.',
    impact: 'High',
    action: 'Increase Budget',
  },
  {
    id: 2,
    type: 'warning' as const,
    title: 'TikTok ROAS trending below target (3.2x vs 5.0x goal)',
    description: 'The Mobile App Install Drive has underperformed for 3 consecutive weeks. Consider pausing and reallocating to higher-performing channels.',
    impact: 'Medium',
    action: 'Review Campaign',
  },
  {
    id: 3,
    type: 'info' as const,
    title: 'Holiday creative set drove 11.4x ROAS — repurpose for Q2',
    description: 'The holiday promo banner set achieved your highest-ever ROAS. Adapting these creatives for Spring Sale could boost conversion rates by 18–24%.',
    impact: 'High',
    action: 'View Creative',
  },
  {
    id: 4,
    type: 'opportunity' as const,
    title: 'LinkedIn CPL dropped 22% — expand B2B targeting',
    description: 'B2B lead generation campaigns show improving efficiency. Broadening audience by job title tier could capture an additional 1,200 qualified leads/month.',
    impact: 'Medium',
    action: 'Expand Targeting',
  },
];
