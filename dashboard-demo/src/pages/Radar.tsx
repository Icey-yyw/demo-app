import React, { useState, useRef, useEffect } from 'react';
import { Info, Filter, Columns2 } from 'lucide-react';
import { PageContainer } from '../components/layout/PageContainer';
import { cn } from '../lib/utils';

// ─── Figma asset URLs ─────────────────────────────────────────────────────────
const imgThumb1 = 'https://www.figma.com/api/mcp/asset/e8a39e2f-ccb8-40f4-b3c3-b43e940bfd68';
const imgThumb2 = 'https://www.figma.com/api/mcp/asset/8bb4cb99-7cdf-4d0e-b9b1-21625f6c613a';
const imgThumb3 = 'https://www.figma.com/api/mcp/asset/28a05a0a-e2d0-4b13-8d25-686e1709ce4a';
const imgThumb4 = 'https://www.figma.com/api/mcp/asset/02c1cda2-6bff-4633-b74f-ec70fb823872';
const iconBrush  = 'https://www.figma.com/api/mcp/asset/84d6cf3c-f7e2-48a1-9597-5a96e3f52820';
const iconWand   = 'https://www.figma.com/api/mcp/asset/7c320a5a-54fe-43e6-a7c0-ca7f0aac8e0a';
const iconCoins  = 'https://www.figma.com/api/mcp/asset/ee33d483-f72a-42bb-9859-1663f0692306';
const iconSort   = 'https://www.figma.com/api/mcp/asset/504e6ab1-2614-4f22-b789-e2bf47bf1a54';
const iconDown   = 'https://www.figma.com/api/mcp/asset/5ba27684-d5ff-4c61-98d9-650a12cd06b6';
const iconLeft   = 'https://www.figma.com/api/mcp/asset/ad7625d5-be44-417c-9ee8-4ff7cfb1f1ef';
const iconRight  = 'https://www.figma.com/api/mcp/asset/b8cb6158-f2f6-44d9-8367-9aca8ff5c221';

// ─── Types ────────────────────────────────────────────────────────────────────
type Grade = 'A+' | 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D';
type CategoryTab = 'winners' | 'high-iteration' | 'iteration-candidates' | 'all';
type GenerationTab = 'generating' | 'generation-complete' | 'before-generation';
type SortDir = 'asc' | 'desc' | null;

interface TableRow {
  id: string;
  thumbnail: string;
  name: string;
  type: 'Image' | 'Video' | 'Banner';
  adCount: number;
  grade: Grade;
  spend: number;
  roas: number;
  hookGrade: Grade;
  retentionGrade: Grade;
  ctrGrade: Grade;
  aiSuggestion: string;
  coins: number;
}

// ─── Mock data ────────────────────────────────────────────────────────────────
const ALL_ROWS: TableRow[] = [
  { id: '1', thumbnail: imgThumb1, name: 'NY white Chicag...', type: 'Image', adCount: 4, grade: 'B-', spend: 611.23, roas: 2.80, hookGrade: 'C', retentionGrade: 'B', ctrGrade: 'C', aiSuggestion: 'Improve the CTA language to drive urgency.', coins: 1298 },
  { id: '2', thumbnail: imgThumb2, name: 'Fresh pepperoni banana meatball l...', type: 'Video', adCount: 2, grade: 'B-', spend: 511.23, roas: 1.22, hookGrade: 'C', retentionGrade: 'B', ctrGrade: 'C', aiSuggestion: 'Simplify layout to a single, high-intent call to action.', coins: 1428 },
  { id: '3', thumbnail: imgThumb3, name: 'Hand broccoli broccoli deep las...', type: 'Image', adCount: 2, grade: 'B-', spend: 253.32, roas: 2.33, hookGrade: 'C', retentionGrade: 'B', ctrGrade: 'C', aiSuggestion: 'Test UGC-style authentic footage to build trust and lift metrics.', coins: 1028 },
  { id: '4', thumbnail: imgThumb4, name: 'Ranch large mozzarella meatb...', type: 'Image', adCount: 2, grade: 'B-', spend: 532.40, roas: 1.24, hookGrade: 'C', retentionGrade: 'B', ctrGrade: 'C', aiSuggestion: 'Refine CTA language to emphasize limited-time offers.', coins: 998 },
];

const CATEGORY_COUNTS: Record<CategoryTab, number> = {
  'winners': 6,
  'high-iteration': 6,
  'iteration-candidates': 10,
  'all': 39,
};

const PAGE_SIZES = [10, 20, 50, 100];

// ─── Grade badge ──────────────────────────────────────────────────────────────
function GradeBadge({ grade }: { grade: Grade }) {
  const isBlue   = ['B+', 'B', 'B-'].includes(grade);
  const isGreen  = ['A+', 'A', 'A-'].includes(grade);
  const isGold   = ['C+', 'C', 'C-'].includes(grade);
  const isRed    = grade === 'D';

  return (
    <span className={cn(
      'inline-flex items-center px-2 py-px rounded text-[12px] font-semibold border leading-5 whitespace-nowrap',
      isBlue  && 'bg-[#E6F4FF] border-[#91CAFF] text-[#1677FF]',
      isGreen && 'bg-[#F6FFED] border-[#B7EB8F] text-[#52C41A]',
      isGold  && 'bg-[#FFF8E6] border-[#FFD480] text-[#F38D05]',
      isRed   && 'bg-[#FFF1F0] border-[#FFA39E] text-[#FF4D4F]',
    )}>
      {grade}
    </span>
  );
}

// ─── Switch toggle ────────────────────────────────────────────────────────────
function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-[16px] w-[28px] flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200',
        checked ? 'bg-[#F66C30]' : 'bg-black/25',
      )}
    >
      <span className={cn(
        'absolute top-[2px] h-[12px] w-[12px] rounded-full bg-white shadow-[0_2px_4px_rgba(0,35,11,0.2)] transition-all duration-200',
        checked ? 'left-[14px]' : 'left-[2px]',
      )} />
    </button>
  );
}

// ─── Page size dropdown ───────────────────────────────────────────────────────
function PageSizeSelect({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 h-8 px-3 bg-white border border-black/15 rounded-md text-sm text-[rgba(0,0,0,0.88)] hover:border-[#F66C30] transition-colors"
      >
        <span>{value} / page</span>
        <img src={iconDown} alt="" className="w-4 h-4 opacity-45" />
      </button>
      {open && (
        <div className="absolute right-0 bottom-full mb-1 w-32 bg-white border border-[rgba(0,0,0,0.1)] rounded-lg shadow-lg z-20 py-1 fade-in">
          {PAGE_SIZES.map(size => (
            <button
              key={size}
              onClick={() => { onChange(size); setOpen(false); }}
              className={cn(
                'w-full text-left px-3 py-1.5 text-sm transition-colors',
                size === value
                  ? 'text-[#F66C30] font-medium bg-[#FFF2EC]'
                  : 'text-[rgba(0,0,0,0.88)] hover:bg-[#F5F5F5]',
              )}
            >
              {size} / page
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Row actions dropdown (hover) ─────────────────────────────────────────────
function RowActions({ rowId }: { rowId: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} className="flex flex-col justify-center h-full px-2 py-3 relative">
      <button
        onClick={(e) => { e.stopPropagation(); setMenuOpen(false); }}
        className="flex items-center gap-2 h-8 text-sm font-medium text-[#F66C30] hover:text-[#E5561D] transition-colors"
        aria-label={`Iterate with AI for row ${rowId}`}
      >
        <img src={iconBrush} alt="" className="w-4 h-4" />
        Iterate with AI
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); setMenuOpen(false); }}
        className="flex items-center gap-2 h-8 text-sm font-medium text-[#F66C30] hover:text-[#E5561D] transition-colors"
        aria-label={`View AI Strategy for row ${rowId}`}
      >
        <img src={iconWand} alt="" className="w-4 h-4" />
        View AI Strategy
      </button>

      {menuOpen && (
        <div className="absolute right-0 top-0 w-44 bg-white border border-[rgba(0,0,0,0.1)] rounded-lg shadow-xl z-30 py-1 fade-in">
          {['Duplicate', 'Archive', 'Export data', 'Delete'].map((item, i) => (
            <React.Fragment key={item}>
              {i === 3 && <div className="border-t border-[rgba(0,0,0,0.06)] my-1" />}
              <button
                className={cn(
                  'w-full text-left px-3 py-2 text-sm transition-colors',
                  i === 3
                    ? 'text-[#FF4D4F] hover:bg-[#FFF1F0]'
                    : 'text-[rgba(0,0,0,0.88)] hover:bg-[#F5F5F5]',
                )}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </button>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export const Radar: React.FC = () => {
  const [categoryTab, setCategoryTab] = useState<CategoryTab>('high-iteration');
  const [generationTab, setGenerationTab] = useState<GenerationTab>('generation-complete');
  const [showAdStatus, setShowAdStatus] = useState(false);
  const [spendSort, setSpendSort] = useState<SortDir>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const totalItems = 39;
  const totalPages = Math.ceil(totalItems / pageSize);

  const rows = spendSort === 'asc'
    ? [...ALL_ROWS].sort((a, b) => a.spend - b.spend)
    : spendSort === 'desc'
    ? [...ALL_ROWS].sort((a, b) => b.spend - a.spend)
    : ALL_ROWS;

  const netSpend = rows.reduce((s, r) => s + r.spend, 0);
  const netRoas = rows.reduce((s, r) => s + r.roas, 0) / rows.length;

  const categoryTabs: { id: CategoryTab; label: string }[] = [
    { id: 'winners', label: '🏆 Winners' },
    { id: 'high-iteration', label: '🚩 High iteration potential' },
    { id: 'iteration-candidates', label: '👀 Iteration candidates' },
    { id: 'all', label: 'All' },
  ];

  const generationTabs: { id: GenerationTab; label: string }[] = [
    { id: 'generating', label: 'Generating' },
    { id: 'generation-complete', label: 'Generation Complete' },
    { id: 'before-generation', label: 'Before Generation' },
  ];

  return (
    <PageContainer
      title="Radar"
      subtitle="Radar uses a Weighted Metric System to evaluate creative performance over the last 30 days and identify iteration opportunities. Best results are achieved with ad spend over $10,000/month."
    >
      <div className="bg-white rounded-xl border border-[rgba(0,0,0,0.06)] overflow-hidden">

        {/* ── Filter bar ── */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[rgba(0,0,0,0.06)]">
          {/* Left: dimension filter */}
          <button className="flex items-center gap-2 h-8 px-3 bg-white border border-black/15 rounded-md text-sm text-[rgba(0,0,0,0.88)] hover:border-[#F66C30] hover:text-[#F66C30] transition-colors shadow-[0_2px_0_rgba(255,255,255,0.04)]">
            <Filter size={14} className="flex-shrink-0" />
            Dimension filter
          </button>

          {/* Right: customize + toggle */}
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 h-8 px-3 bg-white border border-black/15 rounded-md text-sm text-[rgba(0,0,0,0.88)] hover:border-[#F66C30] hover:text-[#F66C30] transition-colors shadow-[0_2px_0_rgba(255,255,255,0.04)]">
              <Columns2 size={14} className="flex-shrink-0" />
              Customize columns
            </button>
            <div className="flex items-center gap-2 h-8 px-3 bg-white border border-black/15 rounded-md shadow-[0_2px_0_rgba(255,255,255,0.04)]">
              <span className="text-sm text-[rgba(0,0,0,0.88)]">Show ad status</span>
              <Toggle checked={showAdStatus} onChange={setShowAdStatus} />
            </div>
          </div>
        </div>

        {/* ── Category tabs (Winners / High iteration / Iteration candidates / All) ── */}
        <div className="flex items-end gap-1 px-4 pt-3 border-b border-[rgba(0,0,0,0.06)]">
          {categoryTabs.map(tab => {
            const isActive = categoryTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setCategoryTab(tab.id)}
                className={cn(
                  'flex items-center gap-2 px-3 py-3 rounded-t-md border border-b-0 text-sm font-semibold transition-colors duration-150',
                  isActive
                    ? 'bg-white border-[rgba(0,0,0,0.06)] text-[rgba(0,0,0,0.88)]'
                    : 'bg-[#F5F5F5] border-[rgba(0,0,0,0.06)] text-[rgba(0,0,0,0.65)] hover:bg-white',
                )}
              >
                <span>{tab.label}</span>
                <span className="inline-flex items-center px-1.5 py-px rounded text-[11px] border border-[rgba(0,0,0,0.06)] bg-[rgba(0,0,0,0.02)] text-[rgba(0,0,0,0.88)]">
                  {CATEGORY_COUNTS[tab.id]}
                </span>
                {tab.id !== 'all' && (
                  <Info size={14} className="text-[rgba(0,0,0,0.35)]" />
                )}
              </button>
            );
          })}
        </div>

        {/* ── Generation sub-tabs ── */}
        <div className="flex items-center gap-8 px-4 border-b border-[rgba(0,0,0,0.06)]">
          {generationTabs.map(tab => {
            const isActive = generationTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setGenerationTab(tab.id)}
                className={cn(
                  'py-3 text-sm transition-colors duration-150 border-b-2',
                  isActive
                    ? 'border-[#F66C30] text-[#F66C30] font-semibold'
                    : 'border-transparent text-[rgba(0,0,0,0.88)] hover:text-[#F66C30]',
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ── Table ── */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] border-collapse text-sm">
            <thead>
              <tr className="bg-[rgba(0,0,0,0.02)]">
                {/* Creative asset */}
                <th className="w-[200px] px-2 py-3 text-left border-b border-r border-[rgba(0,0,0,0.06)]">
                  <span className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)]">Creative asset</span>
                </th>
                {/* Overall grade */}
                <th className="w-[111px] px-2 py-3 text-left border-b border-x border-[rgba(0,0,0,0.06)]">
                  <span className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)]">Overall grade</span>
                </th>
                {/* Spend (sortable) */}
                <th className="w-[88px] px-2 py-3 text-left border-b border-x border-[rgba(0,0,0,0.06)]">
                  <button
                    onClick={() => setSpendSort(s => s === 'asc' ? 'desc' : s === 'desc' ? null : 'asc')}
                    className="flex items-center gap-1.5 text-[14px] font-semibold text-[rgba(0,0,0,0.88)] hover:text-[#F66C30] transition-colors group"
                  >
                    Spend
                    <img
                      src={iconSort}
                      alt="sort"
                      className={cn(
                        'w-2 h-3 transition-opacity',
                        spendSort ? 'opacity-100' : 'opacity-30 group-hover:opacity-60',
                      )}
                      style={spendSort === 'asc' ? { transform: 'scaleY(-1)' } : undefined}
                    />
                  </button>
                </th>
                {/* ROAS */}
                <th className="w-[88px] px-2 py-3 text-left border-b border-x border-[rgba(0,0,0,0.06)]">
                  <span className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)]">ROAS</span>
                </th>
                {/* Hook-G */}
                <th className="w-[72px] px-2 py-3 text-left border-b border-x border-[rgba(0,0,0,0.06)]">
                  <span className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)]">Hook-G</span>
                </th>
                {/* Retention-G */}
                <th className="w-[100px] px-2 py-3 text-left border-b border-x border-[rgba(0,0,0,0.06)]">
                  <span className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)]">Retention-G</span>
                </th>
                {/* CTR-G */}
                <th className="w-[72px] px-2 py-3 text-left border-b border-x border-[rgba(0,0,0,0.06)]">
                  <span className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)]">CTR-G</span>
                </th>
                {/* AI Suggestion */}
                <th className="w-[208px] px-2 py-3 text-left border-b border-x border-[rgba(0,0,0,0.06)]">
                  <span className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)]">AI Suggestion</span>
                </th>
                {/* Action — sticky right with shadow */}
                <th className="w-[189px] px-2 py-3 text-left border-b border-l border-[rgba(0,0,0,0.06)] sticky right-0 bg-[rgba(0,0,0,0.02)] shadow-[-1px_0_8px_rgba(0,0,0,0.08)]">
                  <span className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)]">Action</span>
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map(row => (
                <tr
                  key={row.id}
                  className="group hover:bg-[#FFFAF7] transition-colors duration-100 cursor-pointer"
                >
                  {/* Creative asset */}
                  <td className="px-2 py-3 border-b border-[rgba(0,0,0,0.06)] w-[200px]">
                    <div className="flex items-center gap-2">
                      <img
                        src={row.thumbnail}
                        alt={row.name}
                        className="w-12 h-12 rounded object-cover flex-shrink-0"
                      />
                      <div className="flex flex-col gap-2 min-w-0">
                        <p className="text-[14px] text-[rgba(0,0,0,0.88)] truncate leading-[22px]">
                          {row.name}
                        </p>
                        <span className="inline-flex items-center gap-1 px-2 py-px bg-[#FAFAFA] border border-[#D9D9D9] rounded text-[12px] text-[rgba(0,0,0,0.85)] whitespace-nowrap w-fit">
                          {row.type} · {row.adCount} ads
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Overall grade */}
                  <td className="px-2 py-3 border-b border-[rgba(0,0,0,0.06)] w-[111px]">
                    <GradeBadge grade={row.grade} />
                  </td>

                  {/* Spend */}
                  <td className="px-2 py-3 border-b border-[rgba(0,0,0,0.06)] w-[88px] text-[14px] text-[rgba(0,0,0,0.88)]">
                    ${row.spend.toFixed(2)}
                  </td>

                  {/* ROAS */}
                  <td className="px-2 py-3 border-b border-[rgba(0,0,0,0.06)] w-[88px] text-[14px] text-[rgba(0,0,0,0.88)]">
                    {row.roas.toFixed(2)}
                  </td>

                  {/* Hook-G */}
                  <td className="px-2 py-3 border-b border-[rgba(0,0,0,0.06)] w-[72px]">
                    <GradeBadge grade={row.hookGrade} />
                  </td>

                  {/* Retention-G */}
                  <td className="px-2 py-3 border-b border-[rgba(0,0,0,0.06)] w-[100px]">
                    <GradeBadge grade={row.retentionGrade} />
                  </td>

                  {/* CTR-G */}
                  <td className="px-2 py-3 border-b border-[rgba(0,0,0,0.06)] w-[72px]">
                    <GradeBadge grade={row.ctrGrade} />
                  </td>

                  {/* AI Suggestion */}
                  <td className="px-2 py-3 border-b border-[rgba(0,0,0,0.06)] w-[208px]">
                    <div className="flex flex-col gap-2">
                      <p className="text-[14px] text-[rgba(0,0,0,0.65)] leading-[22px]">
                        {row.aiSuggestion}
                      </p>
                      <div className="flex items-center gap-1">
                        <img src={iconCoins} alt="" className="w-3.5 h-3.5 opacity-65" />
                        <span className="text-[12px] font-semibold text-[rgba(0,0,0,0.65)]">
                          {row.coins.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Action — sticky right */}
                  <td className="border-b border-l border-[rgba(0,0,0,0.06)] w-[189px] sticky right-0 bg-white group-hover:bg-[#FFFAF7] transition-colors shadow-[-2px_0_8px_rgba(0,0,0,0.08)]">
                    <RowActions rowId={row.id} />
                  </td>
                </tr>
              ))}

              {/* Net results footer row */}
              <tr className="bg-white">
                <td className="px-3 py-3.5 border-b border-[rgba(0,0,0,0.06)] w-[200px]">
                  <span className="text-[14px] font-semibold text-[rgba(0,0,0,0.88)]">Net results</span>
                </td>
                <td className="px-2 py-3.5 border-b border-[rgba(0,0,0,0.06)] w-[111px]" />
                <td className="px-2 py-3.5 border-b border-[rgba(0,0,0,0.06)] w-[88px]">
                  <p className="text-[12px] text-[rgba(0,0,0,0.88)]">${netSpend.toFixed(2)}</p>
                  <p className="text-[12px] text-[rgba(0,0,0,0.45)]">Avg ${(netSpend / rows.length).toFixed(2)}</p>
                </td>
                <td className="px-2 py-3.5 border-b border-[rgba(0,0,0,0.06)] w-[88px]">
                  <p className="text-[12px] text-[rgba(0,0,0,0.88)]">—</p>
                  <p className="text-[12px] text-[rgba(0,0,0,0.45)]">Avg {netRoas.toFixed(2)}</p>
                </td>
                <td className="border-b border-[rgba(0,0,0,0.06)] w-[72px]" />
                <td className="border-b border-[rgba(0,0,0,0.06)] w-[100px]" />
                <td className="border-b border-[rgba(0,0,0,0.06)] w-[72px]" />
                <td className="border-b border-[rgba(0,0,0,0.06)] w-[208px]" />
                <td className="border-b border-l border-[rgba(0,0,0,0.06)] w-[189px] sticky right-0 bg-white shadow-[-2px_0_8px_rgba(0,0,0,0.08)]" />
              </tr>
            </tbody>
          </table>
        </div>

        {/* ── Pagination ── */}
        <div className="flex items-center justify-end gap-4 px-4 py-4">
          <span className="text-[14px] text-[rgba(0,0,0,0.88)]">
            Total {totalItems} items
          </span>

          <div className="flex items-center gap-2">
            {/* Prev */}
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              className={cn(
                'w-8 h-8 flex items-center justify-center rounded-md border border-[rgba(0,0,0,0.15)] transition-colors',
                currentPage === 1
                  ? 'text-[rgba(0,0,0,0.25)] cursor-not-allowed'
                  : 'text-[rgba(0,0,0,0.88)] hover:border-[#F66C30] hover:text-[#F66C30]',
              )}
              aria-label="Previous page"
            >
              <img src={iconLeft} alt="prev" className="w-3.5 h-3.5" />
            </button>

            {/* Page numbers */}
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={cn(
                  'w-8 h-8 flex items-center justify-center rounded-md border text-[14px] transition-colors',
                  page === currentPage
                    ? 'border-[#F66C30] text-[#F66C30] font-semibold'
                    : 'border-[rgba(0,0,0,0.15)] text-[rgba(0,0,0,0.88)] hover:border-[#F66C30] hover:text-[#F66C30]',
                )}
              >
                {page}
              </button>
            ))}

            {/* Next */}
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              className={cn(
                'w-8 h-8 flex items-center justify-center rounded-md border border-[rgba(0,0,0,0.15)] transition-colors',
                currentPage === totalPages
                  ? 'text-[rgba(0,0,0,0.25)] cursor-not-allowed'
                  : 'text-[rgba(0,0,0,0.88)] hover:border-[#F66C30] hover:text-[#F66C30]',
              )}
              aria-label="Next page"
            >
              <img src={iconRight} alt="next" className="w-3.5 h-3.5" />
            </button>
          </div>

          <PageSizeSelect value={pageSize} onChange={(v) => { setPageSize(v); setCurrentPage(1); }} />
        </div>
      </div>
    </PageContainer>
  );
};
