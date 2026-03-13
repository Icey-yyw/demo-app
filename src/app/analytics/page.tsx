'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { GradeBadge, type Grade } from '@/components/ui/GradeBadge'
import { Switch } from '@/components/ui/Switch'
import { Segmented } from '@/components/ui/Segmented'
import { Pagination } from '@/components/ui/Pagination'
import { Button } from '@/components/ui/Button'
import { AIStrategyDrawer } from '@/components/ui/AIStrategyDrawer'

/* ─── Types ──────────────────────────────────────────────────────────────── */

type ContentTab = 'generating' | 'generation-complete' | 'before-generation'
type ScoreTab   = 'winners' | 'high-iteration' | 'candidates' | 'all'

interface Row {
  id: string
  thumb: string
  name: string
  type: 'Video' | 'Image'
  adCount: number
  overall: Grade
  spend: number
  roas: number
  hookG: Grade
  retG: Grade
  ctrG: Grade
  suggestion: string
  iterations: number
  iterateDisabled?: boolean
}

interface GeneratingRow {
  id: string
  thumb: string
  name: string
  type: 'Video' | 'Image'
  adCount: number
  overall: Grade
  spend: number
  roas: number
  hookG: Grade
  retG: Grade
  ctrG: Grade
  startTime: string
  progress: number
}

/* ─── Icons ──────────────────────────────────────────────────────────────── */

const IcoGear = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3">
    <circle cx="7" cy="7" r="2.5"/>
    <path d="M7 1v1.5M7 11.5V13M1 7h1.5M11.5 7H13M2.6 2.6l1.1 1.1M10.3 10.3l1.1 1.1M2.6 11.4l1.1-1.1M10.3 3.7l1.1-1.1" strokeLinecap="round"/>
  </svg>
)
const IcoClock = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3">
    <circle cx="7" cy="7" r="5.5"/><path d="M7 4v3.5L9 9" strokeLinecap="round"/>
  </svg>
)
const IcoSync = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M12 7A5 5 0 1 1 7 2M12 7V3.5M12 7H8.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const IcoFilter = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path d="M1.5 3.5h11M3.5 7h7M5.5 10.5h3" strokeLinecap="round"/>
  </svg>
)
const IcoColumns = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3">
    <rect x="1.5" y="1.5" width="11" height="11" rx="1.5"/>
    <path d="M5 1.5V12.5M9 1.5V12.5"/>
  </svg>
)
const IcoInfo = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
    <circle cx="8" cy="8" r="6.5"/><path d="M8 7.5v4.5M8 5v.5" strokeLinecap="round"/>
  </svg>
)
// Lucide Sparkles
const IcoSparkles = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>
    <path d="M20 3v4M22 5h-4M4 17v2M5 18H3"/>
  </svg>
)
// Lucide ArrowUpRight
const IcoArrowUpRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 7h10v10M7 17 17 7"/>
  </svg>
)
// Lucide Database (for credits/tokens)
const IcoDatabase = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="5" rx="9" ry="3"/>
    <path d="M3 5V19a9 3 0 0 0 18 0V5"/>
    <path d="M3 12a9 3 0 0 0 18 0"/>
  </svg>
)
// Infinity symbol — matches the Figma "AtriaMetaColor" / Meta brand icon in the header
const IcoMetaInfinity = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1877F2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 12c-2-2.5-4-4-6-4a4 4 0 0 0 0 8c2 0 4-1.5 6-4zm0 0c2 2.5 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.5-6 4z"/>
  </svg>
)

const IcoBarChart = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
    <rect x="1" y="7" width="3" height="5" rx="0.8"/><rect x="5" y="4" width="3" height="8" rx="0.8"/><rect x="9" y="1" width="3" height="11" rx="0.8"/>
  </svg>
)
const IcoRadar = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="6.5" cy="6.5" r="5.5"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="6.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
  </svg>
)
const IcoMakeIter = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4">
    <path d="M2 7a5 5 0 1 0 .6-2.4M2 7V3.5M2 7h3.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const IcoSortUpDown = () => (
  <svg width="8" height="12" viewBox="0 0 8 12" fill="currentColor" aria-hidden>
    <path d="M4 0L7 4H1L4 0Z" opacity="0.4"/>
    <path d="M4 12L1 8H7L4 12Z" opacity="1"/>
  </svg>
)
const IcoPencil = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.5 2.5L11.5 4.5L4.5 11.5H2.5V9.5L9.5 2.5Z"/>
    <path d="M8 4L10 6"/>
  </svg>
)
/* ─── Data ───────────────────────────────────────────────────────────────── */

const ROWS: Row[] = [
  {
    id: '1',
    thumb: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=80&h=80&fit=crop&crop=center',
    name: 'NY white Chicago ham peppers meat pesto tomatoes...',
    type: 'Image', adCount: 4,
    overall: 'B-', spend: 611.23, roas: 2.80,
    hookG: 'C', retG: 'B', ctrG: 'C',
    suggestion: 'Improve the CTA language to drive urgency.',
    iterations: 1298,
  },
  {
    id: '2',
    thumb: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=80&h=80&fit=crop&crop=center',
    name: 'Fresh pepperoni banana meatball l...',
    type: 'Video', adCount: 2,
    overall: 'B-', spend: 511.23, roas: 1.22,
    hookG: 'C', retG: 'B', ctrG: 'C',
    suggestion: 'Simplify layout to a single, high-intent call to action.',
    iterations: 1428,
    iterateDisabled: true,
  },
  {
    id: '3',
    thumb: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=80&h=80&fit=crop&crop=center',
    name: 'Hand broccoli broccoli deep lasa...',
    type: 'Image', adCount: 2,
    overall: 'B-', spend: 253.32, roas: 2.33,
    hookG: 'C', retG: 'B', ctrG: 'C',
    suggestion: 'Test UGC-style authentic footage to build trust and lift metrics.',
    iterations: 1028,
  },
  {
    id: '4',
    thumb: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=80&h=80&fit=crop&crop=center',
    name: 'Ranch large mozzarella meatb...',
    type: 'Image', adCount: 2,
    overall: 'B-', spend: 532.4, roas: 1.24,
    hookG: 'C', retG: 'B', ctrG: 'C',
    suggestion: 'Refine CTA language to emphasize limited-time offers.',
    iterations: 998,
  },
]

const GENERATING_ROWS: GeneratingRow[] = [
  {
    id: 'g1',
    thumb: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=80&h=80&fit=crop&crop=center',
    name: 'Ham mozzarella tomatoes pesto deep...',
    type: 'Image', adCount: 4,
    overall: 'B-', spend: 421.23, roas: 2.80,
    hookG: 'C', retG: 'B', ctrG: 'C',
    startTime: '13:00, Aug 03,2026', progress: 70,
  },
  {
    id: 'g2',
    thumb: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=80&h=80&fit=crop&crop=center',
    name: 'Pork thin steak broccoli deep lasa...',
    type: 'Video', adCount: 4,
    overall: 'B-', spend: 121.23, roas: 0.43,
    hookG: 'C', retG: 'B', ctrG: 'C',
    startTime: '13:20, Aug 03,2026', progress: 50,
  },
  {
    id: 'g3',
    thumb: 'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=80&h=80&fit=crop&crop=center',
    name: 'Mayo Chicago mozzarella broccoli...',
    type: 'Video', adCount: 4,
    overall: 'B-', spend: 443.21, roas: 2.23,
    hookG: 'C', retG: 'B', ctrG: 'C',
    startTime: '11:00, Aug 03,2026', progress: 5,
  },
  {
    id: 'g4',
    thumb: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=80&h=80&fit=crop&crop=center',
    name: 'Dolor pepperoni pesto tomatoes m...',
    type: 'Image', adCount: 4,
    overall: 'B-', spend: 231.23, roas: 1.45,
    hookG: 'C', retG: 'B', ctrG: 'C',
    startTime: '09:00, Aug 03,2026', progress: 20,
  },
]

const SCORE_TABS: { id: ScoreTab; emoji: string; label: string; count: number; hasInfo: boolean }[] = [
  { id: 'winners',       emoji: '🏆', label: 'Winners',                 count: 6,  hasInfo: true  },
  { id: 'high-iteration', emoji: '🚩', label: 'High iteration potential', count: 6,  hasInfo: true  },
  { id: 'candidates',   emoji: '👀', label: 'Iteration candidates',     count: 10, hasInfo: true  },
  { id: 'all',          emoji: '',   label: 'All',                      count: 39, hasInfo: false },
]

const CONTENT_TABS: { key: ContentTab; label: string }[] = [
  { key: 'generating',          label: 'Generating'          },
  { key: 'generation-complete', label: 'Generation Complete' },
  { key: 'before-generation',   label: 'Before Generation'   },
]

const SEGMENTED_OPTIONS = [
  { value: 'overview', label: 'Overview', icon: <IcoBarChart /> },
  { value: 'radar',    label: 'Radar',    icon: <IcoRadar />    },
]

/* ─── Page ───────────────────────────────────────────────────────────────── */

export default function RadarPage() {
  const [contentTab,    setContentTab]    = useState<ContentTab>('before-generation')
  const [scoreTab,      setScoreTab]      = useState<ScoreTab>('high-iteration')
  const [page,          setPage]          = useState(1)
  const [showAdStatus,  setShowAdStatus]  = useState(false)
  const [view,          setView]          = useState('radar')
  const [showStrategy,  setShowStrategy]  = useState(false)
  const total = 39

  return (
    <div className="flex flex-col h-full overflow-hidden bg-[var(--color-bg-container)]">

      {/* ── Top header ── */}
      <header
        className="flex items-center justify-between px-6 flex-shrink-0"
        style={{ height: 64, borderBottom: '1px solid rgba(0,0,0,0.06)' }}
      >
        {/* Brand + segmented */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            {/* Meta / Infinity logo */}
            <IcoMetaInfinity />
            <span
              className="font-semibold"
              style={{ fontSize: 20, lineHeight: '28px', color: 'rgba(0,0,0,0.88)' }}
            >
              Lipsum Brand
            </span>
          </div>

          <Segmented
            options={SEGMENTED_OPTIONS}
            value={view}
            onChange={setView}
          />
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          {[
            { icon: <IcoGear />,  label: 'Radar settings'       },
            { icon: <IcoClock />, label: '7-day click, 1-day view' },
          ].map(a => (
            <button type="button"
              key={a.label}
              className="flex items-center gap-1.5 px-2 py-1 rounded text-xs transition-colors hover:bg-[var(--color-fill-secondary)]"
              style={{ color: 'rgba(0,0,0,0.65)' }}
            >
              {a.icon} {a.label}
            </button>
          ))}
          <button type="button"
            className="flex items-center gap-1.5 px-4 h-8 rounded-md text-sm transition-colors hover:bg-[var(--color-fill-secondary)]"
            style={{ color: 'rgba(0,0,0,0.65)', border: '1px solid rgba(0,0,0,0.15)' }}
          >
            <IcoSync /> Synced 1h ago
          </button>
          <Button variant="primary" size="default" className="ml-2">
            Save
          </Button>
        </div>
      </header>

      {/* ── AI Strategy Drawer ── */}
      <AIStrategyDrawer
        open={showStrategy}
        onClose={() => setShowStrategy(false)}
        onTrackInRadar={() => {
          setShowStrategy(false)
          setContentTab('generating')
        }}
      />

      {/* ── Scrollable body ── */}
      <div className="flex-1 overflow-y-auto">
        <div className="px-6 py-6">

          {/* Page title */}
          <h1
            className="font-semibold mb-2"
            style={{ fontSize: 24, lineHeight: '32px', color: 'rgba(0,0,0,0.88)' }}
          >
            Radar
          </h1>
          <p
            className="text-sm mb-6"
            style={{ color: 'rgba(0,0,0,0.65)', lineHeight: '22px' }}
          >
            Radar uses a Weighted Metric System to evaluate creative performance over the last 30 days and identify iteration opportunities.<br />
            Best results are achieved with ad spend over $10,000/month.
          </p>

          {/* ── Filter row ── */}
          <div className="flex items-center justify-between mb-3">
            <button type="button"
              className="flex items-center gap-2 h-8 px-4 rounded-md text-sm transition-colors hover:bg-[var(--color-fill-secondary)]"
              style={{ border: '1px solid rgba(0,0,0,0.15)', color: 'rgba(0,0,0,0.88)' }}
            >
              <IcoFilter /> Dimension filter
            </button>
            <div className="flex items-center gap-2">
              <button type="button"
                className="flex items-center gap-2 h-8 px-4 rounded-md text-sm transition-colors hover:bg-[var(--color-fill-secondary)]"
                style={{ border: '1px solid rgba(0,0,0,0.15)', color: 'rgba(0,0,0,0.88)' }}
              >
                <IcoColumns /> Customize columns
              </button>
              <div
                className="flex items-center gap-2 h-8 px-3 rounded-md text-sm"
                style={{ border: '1px solid rgba(0,0,0,0.15)', color: 'rgba(0,0,0,0.88)' }}
              >
                <span>Show ad status</span>
                <Switch size="small" checked={showAdStatus} onChange={setShowAdStatus} />
              </div>
            </div>
          </div>

          {/* ── Score / category tabs row ── */}
          <div
            className="flex items-end justify-between relative"
            style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}
          >
            <div className="flex items-end gap-1">
              {SCORE_TABS.map(tab => {
                const active = tab.id === scoreTab
                return (
                  <button type="button"
                    key={tab.id}
                    onClick={() => setScoreTab(tab.id)}
                    className={cn(
                      'flex items-center gap-6 px-3 py-3 rounded-t-md transition-colors',
                      active
                        ? 'bg-white -mb-px'
                        : 'bg-[#f5f5f5] hover:bg-[#ebebeb]',
                    )}
                    style={
                      active
                        ? { border: '1px solid #e5e7eb', borderBottomColor: '#ffffff' }
                        : { border: '1px solid rgba(0,0,0,0.06)' }
                    }
                  >
                    <span className="flex items-center gap-2">
                      {tab.emoji && <span>{tab.emoji}</span>}
                      <span
                        className="text-sm font-semibold whitespace-nowrap"
                        style={{ color: active ? 'rgba(0,0,0,0.95)' : 'rgba(0,0,0,0.88)' }}
                      >
                        {tab.label}
                      </span>
                      {/* Count badge */}
                      <span
                        className="inline-flex items-center px-2 py-px text-xs rounded"
                        style={{
                          border: '1px solid rgba(0,0,0,0.06)',
                          background: 'rgba(0,0,0,0.02)',
                          color: 'rgba(0,0,0,0.88)',
                        }}
                      >
                        {tab.count}
                      </span>
                    </span>
                    {tab.hasInfo && (
                      <span style={{ color: 'rgba(0,0,0,0.45)' }}>
                        <IcoInfo />
                      </span>
                    )}
                  </button>
                )
              })}
            </div>

            {/* Make me iterations — hidden per Figma (opacity-0) */}
            <button type="button"
              className="flex items-center gap-1.5 h-8 px-3 mb-2 rounded-md text-sm font-semibold text-white"
              style={{
                opacity: 0,
                background: 'linear-gradient(101.67deg, #281406 2.71%, #4f2b13 91.6%)',
                pointerEvents: 'none',
              }}
            >
              <IcoMakeIter /> Make me iterations
            </button>
          </div>

          {/* ── Content sub-tabs ── */}
          <div
            className="flex items-center gap-8"
            style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}
          >
            {CONTENT_TABS.map(t => {
              const active = t.key === contentTab
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setContentTab(t.key)}
                  className={cn(
                    'flex items-center text-sm transition-colors',
                    active ? 'font-semibold' : 'font-normal hover:opacity-70',
                  )}
                  style={{
                    paddingTop: 12,
                    paddingBottom: 12,
                    color: active ? 'var(--color-primary)' : 'rgba(0,0,0,0.88)',
                    borderBottom: `3px solid ${active ? 'var(--color-primary)' : 'transparent'}`,
                    marginBottom: -1,
                  }}
                >
                  {t.label}
                </button>
              )
            })}
          </div>

          {/* ── Table ── */}
          <div className="overflow-x-auto bg-white">
            <table
              className="w-full border-collapse"
              style={{ minWidth: 1128 }}
            >
              {/* ── Header ── */}
              <thead>
                <tr
                  style={{
                    height: 48,
                    background: 'rgba(0,0,0,0.02)',
                    borderBottom: '1px solid rgba(0,0,0,0.06)',
                  }}
                >
                  <th className="text-left" style={{ width: 200, minWidth: 200 }}>
                    <span className="block px-2 text-sm font-semibold" style={{ color: 'rgba(0,0,0,0.88)' }}>
                      Creative asset
                    </span>
                  </th>
                  {(contentTab === 'before-generation'
                    ? [
                        { label: 'Overall grade', w: 133 },
                        { label: 'Spend',         w: 133, sort: true },
                        { label: 'ROAS',          w: 133, sort: true },
                        { label: 'Hook-G',        w: 100 },
                        { label: 'Retention-G',   w: 100 },
                        { label: 'CTR-G',         w: 100 },
                        { label: 'Action',        w: 229 },
                      ]
                    : contentTab === 'generating'
                      ? [
                          { label: 'Overall grade',         w: 111 },
                          { label: 'Spend',                 w: 88, sort: true },
                          { label: 'ROAS',                  w: 88  },
                          { label: 'Hook-G',                w: 72  },
                          { label: 'Retention-G',           w: 100 },
                          { label: 'CTR-G',                 w: 72  },
                          { label: 'Start Generation Time', w: 180 },
                          { label: 'Progress',              w: 217 },
                        ]
                      : [
                          { label: 'Overall grade', w: 111 },
                          { label: 'Spend',         w: 88, sort: true },
                          { label: 'ROAS',          w: 88  },
                          { label: 'Hook-G',        w: 72  },
                          { label: 'Retention-G',   w: 100 },
                          { label: 'CTR-G',         w: 72  },
                          { label: 'AI Suggestion', w: 208 },
                          { label: 'Action',        w: 189 },
                        ]
                  ).map(col => (
                    <th key={col.label} className="text-left" style={{ width: col.w, minWidth: col.w }}>
                      <span
                        className="flex items-center gap-2 px-2 text-sm font-semibold"
                        style={{ color: 'rgba(0,0,0,0.88)' }}
                      >
                        {col.label}
                        {(col as { sort?: boolean }).sort && <IcoSortUpDown />}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>

              {/* ── Body ── */}
              <tbody>
                {contentTab === 'before-generation'
                  ? ROWS.map(row => (
                      <tr
                        key={row.id}
                        className="group transition-colors hover:bg-[var(--color-fill-bg)]"
                        style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}
                      >
                        {/* Creative asset */}
                        <td className="align-middle py-3 px-2" style={{ height: 96, width: 200 }}>
                          <div className="flex items-center gap-2">
                            <img
                              src={row.thumb}
                              alt=""
                              className="rounded object-cover flex-shrink-0"
                              style={{ width: 48, height: 48, border: '1px solid rgba(0,0,0,0.06)' }}
                            />
                            <div className="min-w-0 flex-1">
                              <p
                                className="text-sm leading-snug mb-2 overflow-hidden text-ellipsis whitespace-nowrap"
                                style={{ maxWidth: 136, color: 'rgba(0,0,0,0.88)' }}
                              >
                                {row.name}
                              </p>
                              <span
                                className="inline-flex items-center text-xs px-2 py-px rounded"
                                style={{
                                  border: '1px solid var(--color-border)',
                                  background: '#FAFAFA',
                                  color: 'rgba(0,0,0,0.85)',
                                }}
                              >
                                {row.type} · {row.adCount} ads
                              </span>
                            </div>
                          </div>
                        </td>
                        {/* Overall grade */}
                        <td className="px-2 align-middle" style={{ width: 133 }}>
                          <GradeBadge grade={row.overall} />
                        </td>
                        {/* Spend */}
                        <td className="px-2 align-middle" style={{ width: 133 }}>
                          <span className="text-sm tabular-nums" style={{ color: 'rgba(0,0,0,0.88)' }}>
                            ${row.spend.toFixed(2)}
                          </span>
                        </td>
                        {/* ROAS */}
                        <td className="px-2 align-middle" style={{ width: 133 }}>
                          <span className="text-sm tabular-nums" style={{ color: 'rgba(0,0,0,0.88)' }}>
                            {row.roas.toFixed(2)}
                          </span>
                        </td>
                        {/* Hook-G */}
                        <td className="px-2 align-middle" style={{ width: 100 }}>
                          <GradeBadge grade={row.hookG} />
                        </td>
                        {/* Retention-G */}
                        <td className="px-2 align-middle" style={{ width: 100 }}>
                          <GradeBadge grade={row.retG} />
                        </td>
                        {/* CTR-G */}
                        <td className="px-2 align-middle" style={{ width: 100 }}>
                          <GradeBadge grade={row.ctrG} />
                        </td>
                        {/* Action */}
                        <td
                          className="px-2 align-middle"
                          style={{ width: 229 }}
                        >
                          <button
                            type="button"
                            className="inline-flex items-center gap-1.5 text-sm font-medium hover:opacity-80 transition-opacity"
                            style={{ color: '#f66c30' }}
                          >
                            <IcoPencil /> Generate AI strategy
                          </button>
                        </td>
                      </tr>
                    ))
                  : contentTab === 'generating'
                  ? GENERATING_ROWS.map(row => (
                      <tr
                        key={row.id}
                        className="group transition-colors hover:bg-[var(--color-fill-bg)]"
                        style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}
                      >
                        {/* Creative asset */}
                        <td className="align-middle py-3 px-2" style={{ height: 96, width: 200 }}>
                          <div className="flex items-center gap-2">
                            <img
                              src={row.thumb}
                              alt=""
                              className="rounded object-cover flex-shrink-0"
                              style={{ width: 48, height: 48, border: '1px solid rgba(0,0,0,0.06)' }}
                            />
                            <div className="min-w-0 flex-1">
                              <p
                                className="text-sm leading-snug mb-2 overflow-hidden text-ellipsis whitespace-nowrap"
                                style={{ maxWidth: 136, color: 'rgba(0,0,0,0.88)' }}
                              >
                                {row.name}
                              </p>
                              <span
                                className="inline-flex items-center text-xs px-2 py-px rounded"
                                style={{
                                  border: '1px solid var(--color-border)',
                                  background: '#FAFAFA',
                                  color: 'rgba(0,0,0,0.85)',
                                }}
                              >
                                {row.type} · {row.adCount} ads
                              </span>
                            </div>
                          </div>
                        </td>
                        {/* Overall grade */}
                        <td className="px-2 align-middle" style={{ width: 111 }}>
                          <GradeBadge grade={row.overall} />
                        </td>
                        {/* Spend */}
                        <td className="px-2 align-middle" style={{ width: 88 }}>
                          <span className="text-sm tabular-nums" style={{ color: 'rgba(0,0,0,0.88)' }}>
                            ${row.spend.toFixed(2)}
                          </span>
                        </td>
                        {/* ROAS */}
                        <td className="px-2 align-middle" style={{ width: 88 }}>
                          <span className="text-sm tabular-nums" style={{ color: 'rgba(0,0,0,0.88)' }}>
                            {row.roas.toFixed(2)}
                          </span>
                        </td>
                        {/* Hook-G */}
                        <td className="px-2 align-middle" style={{ width: 72 }}>
                          <GradeBadge grade={row.hookG} />
                        </td>
                        {/* Retention-G */}
                        <td className="px-2 align-middle" style={{ width: 100 }}>
                          <GradeBadge grade={row.retG} />
                        </td>
                        {/* CTR-G */}
                        <td className="px-2 align-middle" style={{ width: 72 }}>
                          <GradeBadge grade={row.ctrG} />
                        </td>
                        {/* Start Generation Time */}
                        <td className="px-2 align-middle" style={{ width: 180 }}>
                          <span className="text-sm" style={{ color: 'rgba(0,0,0,0.85)' }}>
                            {row.startTime}
                          </span>
                        </td>
                        {/* Progress */}
                        <td className="px-2 align-middle" style={{ width: 217 }}>
                          <div className="flex items-center gap-2">
                            {/* Track */}
                            <div
                              className="flex-1 rounded-full overflow-hidden"
                              style={{ height: 6, background: '#f5f5f5' }}
                            >
                              {/* Fill */}
                              <div
                                className="h-full rounded-full"
                                style={{ width: `${row.progress}%`, background: '#f66c30' }}
                              />
                            </div>
                            {/* Percentage */}
                            <span
                              className="text-sm tabular-nums flex-shrink-0"
                              style={{ width: 36, color: 'rgba(0,0,0,0.85)', textAlign: 'right' }}
                            >
                              {row.progress}%
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))
                  : ROWS.map(row => (
                      <tr
                        key={row.id}
                        className="group transition-colors hover:bg-[var(--color-fill-bg)]"
                        style={{ borderBottom: '1px solid rgba(0,0,0,0.06)' }}
                      >
                        {/* Creative asset */}
                        <td className="align-middle py-3 px-2" style={{ height: 96, width: 200 }}>
                          <div className="flex items-center gap-2">
                            <img
                              src={row.thumb}
                              alt=""
                              className="rounded object-cover flex-shrink-0"
                              style={{ width: 48, height: 48, border: '1px solid rgba(0,0,0,0.06)' }}
                            />
                            <div className="min-w-0 flex-1">
                              <p
                                className="text-sm leading-snug mb-2 overflow-hidden text-ellipsis whitespace-nowrap"
                                style={{ maxWidth: 136, color: 'rgba(0,0,0,0.88)' }}
                              >
                                {row.name}
                              </p>
                              <span
                                className="inline-flex items-center text-xs px-2 py-px rounded"
                                style={{
                                  border: '1px solid var(--color-border)',
                                  background: '#FAFAFA',
                                  color: 'rgba(0,0,0,0.85)',
                                }}
                              >
                                {row.type} · {row.adCount} ads
                              </span>
                            </div>
                          </div>
                        </td>
                        {/* Overall grade */}
                        <td className="px-2 align-middle" style={{ width: 111 }}>
                          <GradeBadge grade={row.overall} />
                        </td>
                        {/* Spend */}
                        <td className="px-2 align-middle" style={{ width: 88 }}>
                          <span className="text-sm tabular-nums" style={{ color: 'rgba(0,0,0,0.88)' }}>
                            ${row.spend.toFixed(2)}
                          </span>
                        </td>
                        {/* ROAS */}
                        <td className="px-2 align-middle" style={{ width: 88 }}>
                          <span className="text-sm tabular-nums" style={{ color: 'rgba(0,0,0,0.88)' }}>
                            {row.roas.toFixed(2)}
                          </span>
                        </td>
                        {/* Hook-G */}
                        <td className="px-2 align-middle" style={{ width: 72 }}>
                          <GradeBadge grade={row.hookG} />
                        </td>
                        {/* Retention-G */}
                        <td className="px-2 align-middle" style={{ width: 100 }}>
                          <GradeBadge grade={row.retG} />
                        </td>
                        {/* CTR-G */}
                        <td className="px-2 align-middle" style={{ width: 72 }}>
                          <GradeBadge grade={row.ctrG} />
                        </td>
                        {/* AI Suggestion */}
                        <td className="px-2 align-middle py-3" style={{ width: 208 }}>
                          <p className="text-sm mb-2 leading-snug" style={{ color: 'rgba(0,0,0,0.65)' }}>
                            {row.suggestion}
                          </p>
                          <span className="inline-flex items-center gap-1.5 text-xs" style={{ color: 'rgba(0,0,0,0.65)' }}>
                            <IcoDatabase />
                            <span className="font-semibold">{row.iterations.toLocaleString()}</span>
                          </span>
                        </td>
                        {/* Action */}
                        <td className="px-2 align-middle" style={{ width: 189 }}>
                          <div className="flex flex-col gap-2">
                            <button
                              type="button"
                              className={cn(
                                'inline-flex items-center gap-1.5 text-sm font-medium transition-colors',
                                row.iterateDisabled ? 'text-black/25 cursor-not-allowed' : 'hover:opacity-80',
                              )}
                              style={row.iterateDisabled ? undefined : { color: '#EA580C' }}
                              disabled={row.iterateDisabled}
                            >
                              <IcoSparkles /> Iterate with AI
                            </button>
                            <button
                              type="button"
                              className="inline-flex items-center gap-1.5 text-sm font-medium hover:opacity-80 transition-opacity"
                              style={{ color: '#EA580C' }}
                              onClick={() => setShowStrategy(true)}
                            >
                              <IcoArrowUpRight /> View AI Strategy
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                }

                {/* Net results */}
                <tr style={{ borderTop: '1px solid rgba(0,0,0,0.06)', height: 64 }}>
                  <td className="px-2 align-middle">
                    <span className="text-sm font-semibold" style={{ color: 'rgba(0,0,0,0.88)' }}>
                      Net results
                    </span>
                  </td>
                  <td className="px-2 align-middle" />
                  <td className="px-2 align-middle">
                    <p className="text-sm tabular-nums" style={{ color: 'rgba(0,0,0,0.88)' }}>
                      $293482.23
                    </p>
                    <p className="text-xs" style={{ color: 'rgba(0,0,0,0.45)' }}>Avg $508.15</p>
                  </td>
                  <td className="px-2 align-middle">
                    <p className="text-sm" style={{ color: 'rgba(0,0,0,0.88)' }}>–</p>
                    <p className="text-xs" style={{ color: 'rgba(0,0,0,0.45)' }}>Avg 0.88</p>
                  </td>
                  <td /><td /><td /><td colSpan={2} />
                </tr>
              </tbody>
            </table>
          </div>

          {/* ── Pagination ── */}
          <div
            className="flex items-center justify-end gap-4 px-4 py-4"
            style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}
          >
            <span className="text-sm" style={{ color: 'rgba(0,0,0,0.88)' }}>
              Total {total} items
            </span>
            <Pagination
              current={page}
              total={total}
              pageSize={20}
              onChange={setPage}
            />
          </div>

        </div>
      </div>
    </div>
  )
}
