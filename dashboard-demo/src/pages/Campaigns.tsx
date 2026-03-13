import React, { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  Filter,
  Download,
  MoreHorizontal,
  Edit2,
  Pause,
  Play,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Modal } from '../components/ui/Modal';
import { PageContainer } from '../components/layout/PageContainer';
import { campaigns, type CampaignStatus } from '../data/mockData';
import { formatCurrency, formatNumber } from '../lib/utils';
import { cn } from '../lib/utils';

const statusOptions = [
  { value: 'all', label: 'All Status' },
  { value: 'active', label: 'Active' },
  { value: 'paused', label: 'Paused' },
  { value: 'ended', label: 'Ended' },
  { value: 'draft', label: 'Draft' },
];

const channelOptions = [
  { value: 'all', label: 'All Channels' },
  { value: 'Google Ads', label: 'Google Ads' },
  { value: 'Meta Ads', label: 'Meta Ads' },
  { value: 'TikTok Ads', label: 'TikTok Ads' },
  { value: 'LinkedIn Ads', label: 'LinkedIn Ads' },
];

const PAGE_SIZE = 5;

export const Campaigns: React.FC = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [channelFilter, setChannelFilter] = useState('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [deleteModal, setDeleteModal] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return campaigns.filter((c) => {
      const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || c.status === statusFilter;
      const matchChannel = channelFilter === 'all' || c.channel === channelFilter;
      return matchSearch && matchStatus && matchChannel;
    });
  }, [search, statusFilter, channelFilter]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const allSelected = paginated.length > 0 && paginated.every((c) => selectedIds.includes(c.id));
  const someSelected = paginated.some((c) => selectedIds.includes(c.id));

  const summary = {
    active: campaigns.filter((c) => c.status === 'active').length,
    paused: campaigns.filter((c) => c.status === 'paused').length,
    totalBudget: campaigns.reduce((s, c) => s + c.budget, 0),
    totalSpent: campaigns.reduce((s, c) => s + c.spent, 0),
  };

  return (
    <PageContainer
      title="Campaigns"
      subtitle="Manage and monitor all ad campaigns"
      actions={
        <>
          <Button variant="default" size="md" icon={<Download size={14} />}>Export</Button>
          <Button variant="primary" size="md" icon={<Plus size={14} />}>New Campaign</Button>
        </>
      }
    >

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Campaigns', value: campaigns.length.toString(), color: '#FF6B2B' },
          { label: 'Active', value: summary.active.toString(), color: '#52C41A' },
          { label: 'Total Budget', value: formatCurrency(summary.totalBudget), color: '#1677FF' },
          { label: 'Total Spent', value: formatCurrency(summary.totalSpent), color: '#722ED1' },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-[#E8E8E8] p-4 shadow-sm">
            <p className="text-xs text-[#8C8C8C] mb-1">{s.label}</p>
            <p className="text-xl font-bold" style={{ color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Filters + Table */}
      <Card noPadding>
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 px-5 py-4 border-b border-[#F0F0F0]">
          <div className="flex-1 min-w-[180px] max-w-xs">
            <Input
              placeholder="Search campaigns..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              prefixIcon={<Search size={14} />}
              fullWidth
            />
          </div>
          <Select
            options={statusOptions}
            value={statusFilter}
            onChange={(v) => { setStatusFilter(v); setPage(1); }}
          />
          <Select
            options={channelOptions}
            value={channelFilter}
            onChange={(v) => { setChannelFilter(v); setPage(1); }}
          />
          {(statusFilter !== 'all' || channelFilter !== 'all' || search) && (
            <Button
              variant="ghost"
              size="md"
              onClick={() => { setSearch(''); setStatusFilter('all'); setChannelFilter('all'); setPage(1); }}
            >
              Clear filters
            </Button>
          )}

          <div className="ml-auto flex items-center gap-2">
            {selectedIds.length > 0 && (
              <span className="text-xs text-[#8C8C8C]">{selectedIds.length} selected</span>
            )}
            <Button variant="default" size="md" icon={<Filter size={14} />}>
              Filters
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#F0F0F0] bg-[#FAFAFA]">
                <th className="w-10 px-5 py-3">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    ref={(el) => { if (el) el.indeterminate = someSelected && !allSelected; }}
                    onChange={() => {
                      if (allSelected) setSelectedIds([]);
                      else setSelectedIds(paginated.map((c) => c.id));
                    }}
                    className="w-4 h-4 rounded border-[#D9D9D9] cursor-pointer accent-[#FF6B2B]"
                  />
                </th>
                {['Campaign Name', 'Status', 'Channel', 'Budget', 'Spent', 'Impressions', 'Clicks', 'ROAS', 'Dates', ''].map((h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-semibold text-[#8C8C8C] uppercase tracking-wide whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-5 py-16 text-center">
                    {/* Empty State */}
                    <div className="flex flex-col items-center gap-3">
                      <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                        <rect width="64" height="64" rx="12" fill="#F5F5F5"/>
                        <path d="M20 44V22a2 2 0 012-2h20a2 2 0 012 2v22" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round"/>
                        <path d="M16 44h32" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round"/>
                        <rect x="26" y="30" width="4" height="14" rx="1" fill="#BFBFBF"/>
                        <rect x="34" y="26" width="4" height="18" rx="1" fill="#BFBFBF"/>
                      </svg>
                      <div>
                        <p className="text-sm font-medium text-[#595959]">No campaigns found</p>
                        <p className="text-xs text-[#8C8C8C] mt-1">Try adjusting your search or filters</p>
                      </div>
                      <Button variant="primary" size="sm" icon={<Plus size={13} />}>
                        Create Campaign
                      </Button>
                    </div>
                  </td>
                </tr>
              ) : (
                paginated.map((c) => {
                  const spentPct = c.budget > 0 ? Math.min(100, Math.round(c.spent / c.budget * 100)) : 0;
                  const isSelected = selectedIds.includes(c.id);
                  return (
                    <tr
                      key={c.id}
                      className={cn(
                        'border-b border-[#F0F0F0] transition-colors duration-100',
                        isSelected ? 'bg-[#FFF2EC]' : 'hover:bg-[#FAFAFA]',
                      )}
                    >
                      <td className="w-10 px-5 py-3.5">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => {
                            setSelectedIds((ids) =>
                              isSelected ? ids.filter((i) => i !== c.id) : [...ids, c.id]
                            );
                          }}
                          className="w-4 h-4 rounded border-[#D9D9D9] cursor-pointer accent-[#FF6B2B]"
                        />
                      </td>
                      <td className="px-4 py-3.5 font-medium text-[#262626] max-w-[220px]">
                        <div className="truncate">{c.name}</div>
                        <div className="text-[11px] text-[#8C8C8C] mt-0.5">{c.id}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge variant={c.status as CampaignStatus} />
                      </td>
                      <td className="px-4 py-3.5 text-[#595959] whitespace-nowrap">{c.channel}</td>
                      <td className="px-4 py-3.5 text-[#595959]">{formatCurrency(c.budget)}</td>
                      <td className="px-4 py-3.5">
                        <div>
                          <div className="flex items-center justify-between mb-1 gap-2">
                            <span className="text-[#595959]">{formatCurrency(c.spent)}</span>
                            <span className="text-[10px] text-[#8C8C8C]">{spentPct}%</span>
                          </div>
                          <div className="h-1 w-20 bg-[#F0F0F0] rounded-full overflow-hidden">
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${spentPct}%`,
                                backgroundColor: spentPct > 90 ? 'var(--color-danger)' : 'var(--color-primary)',
                              }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-[#595959]">{c.impressions > 0 ? formatNumber(c.impressions) : '—'}</td>
                      <td className="px-4 py-3.5 text-[#595959]">{c.clicks > 0 ? formatNumber(c.clicks) : '—'}</td>
                      <td className="px-4 py-3.5">
                        {c.roas > 0 ? (
                          <span className={cn(
                            'font-semibold',
                            c.roas >= 5 ? 'text-[#52C41A]' : c.roas >= 3 ? 'text-[#FAAD14]' : 'text-[#FF4D4F]'
                          )}>
                            {c.roas}x
                          </span>
                        ) : <span className="text-[#BFBFBF]">—</span>}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#8C8C8C] whitespace-nowrap">
                        <div>{c.startDate}</div>
                        <div>{c.endDate}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="relative">
                          <button
                            onClick={() => setActiveMenu(activeMenu === c.id ? null : c.id)}
                            className="p-1.5 rounded-md text-[#8C8C8C] hover:bg-[#F0F0F0] hover:text-[#262626] transition-colors duration-100"
                          >
                            <MoreHorizontal size={16} />
                          </button>
                          {activeMenu === c.id && (
                            <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-[#E8E8E8] rounded-lg shadow-lg z-20 py-1 fade-in">
                              {[
                                { icon: <Edit2 size={13} />, label: 'Edit' },
                                { icon: c.status === 'active' ? <Pause size={13} /> : <Play size={13} />, label: c.status === 'active' ? 'Pause' : 'Resume' },
                              ].map((item) => (
                                <button
                                  key={item.label}
                                  className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-[#595959] hover:bg-[#F5F5F5] hover:text-[#262626] transition-colors duration-100"
                                  onClick={() => setActiveMenu(null)}
                                >
                                  {item.icon}
                                  {item.label}
                                </button>
                              ))}
                              <div className="border-t border-[#F5F5F5] my-1" />
                              <button
                                className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-[#FF4D4F] hover:bg-[#FFF1F0] transition-colors duration-100"
                                onClick={() => { setDeleteModal(c.id); setActiveMenu(null); }}
                              >
                                <Trash2 size={13} />
                                Delete
                              </button>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-[#F0F0F0]">
            <span className="text-xs text-[#8C8C8C]">
              Showing {(page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)} of {filtered.length} campaigns
            </span>
            <div className="flex items-center gap-1">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="w-7 h-7 flex items-center justify-center rounded-md border border-[#D9D9D9] text-[#595959] hover:border-[#FF6B2B] hover:text-[#FF6B2B] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150"
              >
                <ChevronLeft size={14} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={cn(
                    'w-7 h-7 flex items-center justify-center rounded-md text-xs font-medium transition-all duration-150',
                    p === page
                      ? 'text-white border border-transparent'
                      : 'border border-[#D9D9D9] text-[#595959] hover:border-[#FF6B2B] hover:text-[#FF6B2B]',
                  )}
                  style={p === page ? { backgroundColor: 'var(--color-primary)', borderColor: 'var(--color-primary)' } : {}}
                >
                  {p}
                </button>
              ))}
              <button
                disabled={page === totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="w-7 h-7 flex items-center justify-center rounded-md border border-[#D9D9D9] text-[#595959] hover:border-[#FF6B2B] hover:text-[#FF6B2B] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal
        open={!!deleteModal}
        onClose={() => setDeleteModal(null)}
        title="Delete Campaign"
        footer={
          <>
            <Button variant="default" onClick={() => setDeleteModal(null)}>Cancel</Button>
            <Button variant="danger" onClick={() => setDeleteModal(null)}>Delete Campaign</Button>
          </>
        }
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-[#FFF1F0] flex items-center justify-center flex-shrink-0">
            <Trash2 size={18} className="text-[#FF4D4F]" />
          </div>
          <div>
            <p className="text-sm text-[#262626] font-medium mb-1">
              Are you sure you want to delete this campaign?
            </p>
            <p className="text-sm text-[#8C8C8C]">
              This action cannot be undone. All campaign data, analytics, and associated creatives will be permanently removed.
            </p>
          </div>
        </div>
      </Modal>

      {/* Click outside handler for context menu */}
      {activeMenu && (
        <div className="fixed inset-0 z-10" onClick={() => setActiveMenu(null)} />
      )}
    </PageContainer>
  );
};
