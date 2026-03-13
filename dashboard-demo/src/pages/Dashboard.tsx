import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  DollarSign,
  MousePointerClick,
  Eye,
  Target,
  ArrowUpRight,
  Megaphone,
  Plus,
  ExternalLink,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { KPICard } from '../components/ui/KPICard';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { revenueData, campaigns } from '../data/mockData';
import { formatCurrency, formatNumber } from '../lib/utils';

const kpiCards = [
  {
    title: 'Total Revenue',
    value: '$2.84M',
    change: 18.4,
    changeLabel: 'vs last quarter',
    icon: <DollarSign size={20} />,
    iconBg: '#FFF2EC',
    iconColor: '#FF6B2B',
  },
  {
    title: 'Total Impressions',
    value: '48.2M',
    change: 12.1,
    changeLabel: 'vs last quarter',
    icon: <Eye size={20} />,
    iconBg: '#E6F4FF',
    iconColor: '#1677FF',
  },
  {
    title: 'Total Clicks',
    value: '1.93M',
    change: 9.3,
    changeLabel: 'vs last quarter',
    icon: <MousePointerClick size={20} />,
    iconBg: '#F6FFED',
    iconColor: '#52C41A',
  },
  {
    title: 'Avg ROAS',
    value: '5.8x',
    change: -2.4,
    changeLabel: 'vs last quarter',
    icon: <Target size={20} />,
    iconBg: '#FFF0F6',
    iconColor: '#EB2F96',
  },
];

const recentCampaigns = campaigns.slice(0, 5);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-[#E8E8E8] rounded-lg shadow-lg p-3 text-sm">
        <p className="font-semibold text-[#262626] mb-1.5">{label}</p>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-[#8C8C8C]">{p.name}:</span>
            <span className="font-medium text-[#262626]">{formatCurrency(p.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const Dashboard: React.FC = () => {
  return (
    <PageContainer
      title="Overview"
      subtitle="March 2025 — Performance snapshot"
      actions={
        <>
          <Button variant="default" size="md">Export Report</Button>
          <Button variant="primary" size="md" icon={<Plus size={14} />}>New Campaign</Button>
        </>
      }
    >

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((kpi) => (
          <KPICard key={kpi.title} {...kpi} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Revenue Chart */}
        <Card
          title="Revenue vs Ad Spend"
          subtitle="12-month rolling view"
          className="xl:col-span-2"
          actions={
            <select className="text-xs text-[#595959] border border-[#D9D9D9] rounded-md px-2 py-1 bg-white outline-none">
              <option>Last 12 months</option>
              <option>Last 6 months</option>
              <option>Last 3 months</option>
            </select>
          }
        >
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF6B2B" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#FF6B2B" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradSpend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1677FF" stopOpacity={0.12} />
                    <stop offset="95%" stopColor="#1677FF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8C8C8C' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#8C8C8C' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}K`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
                  formatter={(value) => <span style={{ color: '#595959' }}>{value}</span>}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#FF6B2B"
                  strokeWidth={2}
                  fill="url(#gradRevenue)"
                  dot={false}
                  activeDot={{ r: 4, fill: '#FF6B2B' }}
                />
                <Area
                  type="monotone"
                  dataKey="adSpend"
                  name="Ad Spend"
                  stroke="#1677FF"
                  strokeWidth={2}
                  fill="url(#gradSpend)"
                  dot={false}
                  activeDot={{ r: 4, fill: '#1677FF' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Quick Stats */}
        <Card title="Quick Stats" subtitle="Current period">
          <div className="space-y-4">
            {[
              { label: 'Active Campaigns', value: '4', icon: <Megaphone size={14} />, color: '#FF6B2B' },
              { label: 'Total Ad Spend', value: '$233.7K', icon: <DollarSign size={14} />, color: '#1677FF' },
              { label: 'Avg. CTR', value: '4.95%', icon: <MousePointerClick size={14} />, color: '#52C41A' },
              { label: 'Top ROAS', value: '11.4x', icon: <Target size={14} />, color: '#EB2F96' },
              { label: 'Conversions', value: '29.5K', icon: <ArrowUpRight size={14} />, color: '#722ED1' },
            ].map((stat) => (
              <div key={stat.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: stat.color + '18', color: stat.color }}
                  >
                    {stat.icon}
                  </div>
                  <span className="text-sm text-[#595959]">{stat.label}</span>
                </div>
                <span className="text-sm font-semibold text-[#262626]">{stat.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-[#F5F5F5]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-[#8C8C8C]">Monthly Budget Used</span>
              <span className="text-xs font-semibold text-[#262626]">73%</span>
            </div>
            <div className="h-1.5 bg-[#F0F0F0] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: '73%', backgroundColor: 'var(--color-primary)' }}
              />
            </div>
            <p className="text-[11px] text-[#8C8C8C] mt-1.5">$233.7K of $320K spent</p>
          </div>
        </Card>
      </div>

      {/* Recent Campaigns Table */}
      <Card
        title="Recent Campaigns"
        subtitle={`${recentCampaigns.length} campaigns shown`}
        actions={
          <Button variant="link" size="sm" iconRight={<ExternalLink size={12} />}>
            View all
          </Button>
        }
        noPadding
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#F0F0F0] bg-[#FAFAFA]">
                {['Campaign', 'Status', 'Channel', 'Budget', 'Spent', 'Impressions', 'CTR', 'ROAS'].map((h) => (
                  <th
                    key={h}
                    className="px-5 py-3 text-left text-xs font-semibold text-[#8C8C8C] uppercase tracking-wide whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentCampaigns.map((c) => (
                <tr
                  key={c.id}
                  className="border-b border-[#F0F0F0] hover:bg-[#FAFAFA] transition-colors duration-100 cursor-pointer"
                >
                  <td className="px-5 py-3.5">
                    <span className="font-medium text-[#262626]">{c.name}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <Badge variant={c.status} />
                  </td>
                  <td className="px-5 py-3.5 text-[#595959]">{c.channel}</td>
                  <td className="px-5 py-3.5 text-[#595959]">{formatCurrency(c.budget)}</td>
                  <td className="px-5 py-3.5">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[#595959]">{formatCurrency(c.spent)}</span>
                        <span className="text-[11px] text-[#8C8C8C]">{Math.round(c.spent / c.budget * 100)}%</span>
                      </div>
                      <div className="h-1 w-24 bg-[#F0F0F0] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${Math.min(100, Math.round(c.spent / c.budget * 100))}%`,
                            backgroundColor: c.spent / c.budget > 0.9 ? 'var(--color-danger)' : 'var(--color-primary)',
                          }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-[#595959]">{formatNumber(c.impressions)}</td>
                  <td className="px-5 py-3.5 text-[#595959]">{c.ctr > 0 ? `${c.ctr}%` : '—'}</td>
                  <td className="px-5 py-3.5">
                    {c.roas > 0 ? (
                      <span
                        className={
                          c.roas >= 5
                            ? 'text-[#52C41A] font-semibold'
                            : c.roas >= 3
                            ? 'text-[#FAAD14] font-semibold'
                            : 'text-[#FF4D4F] font-semibold'
                        }
                      >
                        {c.roas}x
                      </span>
                    ) : (
                      <span className="text-[#BFBFBF]">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </PageContainer>
  );
};
