import React, { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  AlertTriangle,
  Info,
  TrendingUp,
  ArrowUpRight,
  Sparkles,
  Download,
  RefreshCw,
} from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { performanceData, channelBreakdown, aiInsights } from '../data/mockData';
import { formatCurrency, formatNumber } from '../lib/utils';
import { cn } from '../lib/utils';

const CHANNEL_COLORS = ['#FF6B2B', '#1677FF', '#722ED1', '#0077B5'];

const PIE_DATA = channelBreakdown.map((c) => ({
  name: c.channel,
  value: c.spend,
}));

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn('skeleton rounded-lg', className)} />;
}

function InsightCard({ insight }: { insight: typeof aiInsights[0] }) {
  const config = {
    opportunity: {
      icon: <TrendingUp size={16} />,
      bg: 'bg-[#F6FFED]',
      iconBg: 'bg-[#F6FFED]',
      iconColor: 'text-[#52C41A]',
      border: 'border-[#B7EB8F]',
      badgeVariant: 'high' as const,
    },
    warning: {
      icon: <AlertTriangle size={16} />,
      bg: 'bg-[#FFFBE6]',
      iconBg: 'bg-[#FFFBE6]',
      iconColor: 'text-[#FAAD14]',
      border: 'border-[#FFE58F]',
      badgeVariant: 'medium' as const,
    },
    info: {
      icon: <Info size={16} />,
      bg: 'bg-[#E6F4FF]',
      iconBg: 'bg-[#E6F4FF]',
      iconColor: 'text-[#1677FF]',
      border: 'border-[#91CAFF]',
      badgeVariant: 'info' as const,
    },
  }[insight.type];

  return (
    <div className={cn('rounded-xl border p-4 transition-all duration-150 hover:shadow-sm', config.bg, config.border)}>
      <div className="flex items-start gap-3">
        <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0', config.iconBg, config.iconColor)}>
          {config.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className="text-sm font-semibold text-[#262626] leading-snug">{insight.title}</p>
            <Badge variant={config.badgeVariant} label={`${insight.impact} Impact`} showDot={false} className="flex-shrink-0 text-[11px]" />
          </div>
          <p className="text-xs text-[#595959] leading-relaxed mb-2.5">{insight.description}</p>
          <Button variant="default" size="sm">{insight.action}</Button>
        </div>
      </div>
    </div>
  );
}

const CustomBarTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-[#E8E8E8] rounded-lg shadow-lg p-3 text-sm">
        <p className="font-semibold text-[#262626] mb-1.5">{label}</p>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.fill }} />
            <span className="text-[#8C8C8C]">{p.name}:</span>
            <span className="font-medium text-[#262626]">{formatNumber(p.value)}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const Analytics: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(t);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  };

  return (
    <PageContainer
      title="Analytics"
      subtitle="AI-powered performance insights & breakdowns"
      actions={
        <>
          <Button
            variant="default"
            size="md"
            icon={<RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />}
            onClick={handleRefresh}
          >
            Refresh
          </Button>
          <Button variant="default" size="md" icon={<Download size={14} />}>Export</Button>
        </>
      }
    >

      {/* AI Insights Banner */}
      <div className="bg-gradient-to-r from-[#FF6B2B] to-[#FF8044] rounded-xl p-5 text-white">
        <div className="flex items-center gap-2.5 mb-1.5">
          <Sparkles size={18} />
          <span className="text-sm font-semibold">AI Analysis Ready</span>
          <span className="bg-white/20 text-white text-[11px] font-medium px-2 py-0.5 rounded-full">4 insights</span>
        </div>
        <p className="text-sm text-white/80 mb-3">
          Our AI has analyzed your campaign performance and found opportunities to improve ROAS by an estimated 22%.
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="default"
            size="sm"
            className="bg-white text-[#FF6B2B] border-white hover:bg-white/90"
          >
            View all insights
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/10"
          >
            Dismiss
          </Button>
        </div>
      </div>

      {/* KPI Row */}
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-xl border border-[#E8E8E8] p-5 shadow-sm">
              <SkeletonBlock className="h-3 w-24 mb-3" />
              <SkeletonBlock className="h-7 w-16 mb-2" />
              <SkeletonBlock className="h-3 w-20" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Ad Spend', value: '$476.9K', change: '+14.2%', positive: true },
            { label: 'Total Revenue', value: '$2.45M', change: '+18.4%', positive: true },
            { label: 'Blended ROAS', value: '5.14x', change: '+3.2%', positive: true },
            { label: 'Avg. CPA', value: '$18.40', change: '-8.7%', positive: true },
          ].map((m) => (
            <div key={m.label} className="bg-white rounded-xl border border-[#E8E8E8] p-5 shadow-sm">
              <p className="text-xs text-[#8C8C8C] uppercase tracking-wide mb-2">{m.label}</p>
              <p className="text-2xl font-bold text-[#262626] mb-1.5">{m.value}</p>
              <span className={cn('inline-flex items-center gap-0.5 text-xs font-semibold', m.positive ? 'text-[#52C41A]' : 'text-[#FF4D4F]')}>
                <ArrowUpRight size={12} />
                {m.change} vs last period
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Bar Chart */}
        <Card
          title="Campaign Performance Comparison"
          subtitle="Impressions, clicks & conversions by campaign"
          className="xl:col-span-2"
        >
          {loading ? (
            <div className="h-64 flex flex-col gap-3 pt-2">
              <SkeletonBlock className="h-full w-full" />
            </div>
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F0F0F0" />
                  <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#8C8C8C' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#8C8C8C' }} axisLine={false} tickLine={false} tickFormatter={(v) => formatNumber(v)} />
                  <Tooltip content={<CustomBarTooltip />} />
                  <Legend wrapperStyle={{ fontSize: 12 }} formatter={(v) => <span style={{ color: '#595959' }}>{v}</span>} />
                  <Bar dataKey="impressions" name="Impressions" fill="#FFF2EC" stroke="#FF6B2B" strokeWidth={1} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="clicks" name="Clicks" fill="#1677FF" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="conversions" name="Conversions" fill="#52C41A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>

        {/* Pie Chart */}
        <Card title="Spend by Channel" subtitle="Budget distribution">
          {loading ? (
            <div className="flex flex-col items-center gap-4 pt-2">
              <SkeletonBlock className="w-36 h-36 rounded-full" />
              <div className="space-y-2 w-full">
                {[...Array(4)].map((_, i) => (
                  <SkeletonBlock key={i} className="h-4 w-full" />
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="h-40 mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={PIE_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={70}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {PIE_DATA.map((_, index) => (
                        <Cell key={index} fill={CHANNEL_COLORS[index % CHANNEL_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => formatCurrency(Number(value))}
                      contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #E8E8E8' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2">
                {channelBreakdown.map((c, i) => (
                  <div key={c.channel} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: CHANNEL_COLORS[i] }} />
                      <span className="text-xs text-[#595959]">{c.channel}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium text-[#262626]">{formatCurrency(c.spend)}</span>
                      <span className="text-[11px] text-[#8C8C8C]">{c.roas}x</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </Card>
      </div>

      {/* Channel Breakdown Table */}
      <Card title="Channel Performance Breakdown" subtitle="All channels — current period">
        {loading ? (
          <div className="space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex gap-4">
                <SkeletonBlock className="h-5 flex-1" />
                <SkeletonBlock className="h-5 w-20" />
                <SkeletonBlock className="h-5 w-20" />
                <SkeletonBlock className="h-5 w-16" />
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#F0F0F0]">
                  {['Channel', 'Ad Spend', 'Revenue', 'ROAS', 'Impressions', 'Conversions', 'CPA'].map((h) => (
                    <th key={h} className="pb-3 text-left text-xs font-semibold text-[#8C8C8C] uppercase tracking-wide pr-6">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {channelBreakdown.map((c, i) => (
                  <tr key={c.channel} className="border-b border-[#F5F5F5] hover:bg-[#FAFAFA] transition-colors duration-100">
                    <td className="py-3.5 pr-6">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: CHANNEL_COLORS[i] }} />
                        <span className="font-medium text-[#262626]">{c.channel}</span>
                      </div>
                    </td>
                    <td className="py-3.5 pr-6 text-[#595959]">{formatCurrency(c.spend)}</td>
                    <td className="py-3.5 pr-6 text-[#595959]">{formatCurrency(c.revenue)}</td>
                    <td className="py-3.5 pr-6">
                      <span className={cn('font-semibold', c.roas >= 5 ? 'text-[#52C41A]' : c.roas >= 3 ? 'text-[#FAAD14]' : 'text-[#FF4D4F]')}>
                        {c.roas}x
                      </span>
                    </td>
                    <td className="py-3.5 pr-6 text-[#595959]">{formatNumber(c.impressions)}</td>
                    <td className="py-3.5 pr-6 text-[#595959]">{formatNumber(c.conversions)}</td>
                    <td className="py-3.5 pr-6 text-[#595959]">{formatCurrency(c.spend / c.conversions)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* AI Insights */}
      <Card
        title="AI-Powered Insights"
        subtitle="Smart recommendations based on your campaign data"
        actions={
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-[#FFF2EC]">
            <Sparkles size={12} style={{ color: 'var(--color-primary)' }} />
            <span className="text-xs font-medium" style={{ color: 'var(--color-primary)' }}>AI Generated</span>
          </div>
        }
      >
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="border border-[#F0F0F0] rounded-xl p-4 space-y-2">
                <SkeletonBlock className="h-4 w-3/4" />
                <SkeletonBlock className="h-3 w-full" />
                <SkeletonBlock className="h-3 w-5/6" />
                <SkeletonBlock className="h-7 w-24 mt-2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {aiInsights.map((insight) => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        )}
      </Card>
    </PageContainer>
  );
};
