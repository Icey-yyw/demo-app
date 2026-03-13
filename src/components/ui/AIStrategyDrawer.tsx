'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { AdContextModal } from '@/components/ui/AdContextModal'

/* ─── Icons ──────────────────────────────────────────────────────────────── */

const IcoX = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M3 3l10 10M13 3L3 13"/>
  </svg>
)
const IcoArrowLeft = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 3L5 8l5 5"/>
  </svg>
)
const IcoRefresh = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
    <path d="M21 3v5h-5"/>
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
    <path d="M3 21v-5h5"/>
  </svg>
)
const IcoSparkles = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>
    <path d="M20 3v4M22 5h-4M4 17v2M5 18H3"/>
  </svg>
)
const IcoEye = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
)
const IcoExternalLink = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/>
    <line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
)
const IcoPencilEdit = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
)
const IcoTrendUp = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1.5 7.5L4 5l2 2L8.5 2.5"/>
    <path d="M6.5 2.5H8.5V4.5"/>
  </svg>
)
const IcoTrendDown = () => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1.5 2.5L4 5l2-2 2.5 4.5"/>
    <path d="M6.5 7.5H8.5V5.5"/>
  </svg>
)

const IcoTrash = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
)
const IcoSave = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
    <polyline points="17 21 17 13 7 13 7 21"/>
    <polyline points="7 3 7 8 15 8"/>
  </svg>
)
const IcoXSmall = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M3 3l10 10M13 3L3 13"/>
  </svg>
)
const IcoChevronDown = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 4.5L6 8l3.5-3.5"/>
  </svg>
)
const IcoLoader = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="animate-spin">
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
)

/* ─── Types ──────────────────────────────────────────────────────────────── */

type TagColor = 'green' | 'blue' | 'orange' | 'pink' | 'gray'


interface RecoCardData {
  title: string
  tags: { label: string; color: TagColor }[]
  evidence: string
  outcome: string
  samples: string[]
  quote: string
}

export interface AIStrategyDrawerProps {
  open: boolean
  onClose: () => void
  onTrackInRadar?: () => void
}

/* ─── Tag color map (exact Figma values) ─────────────────────────────────── */

const TAG_COLORS: Record<TagColor, { bg: string; border: string; text: string }> = {
  green:  { bg: '#f6ffed', border: '#b7eb8f', text: '#52c41a'           },
  blue:   { bg: '#f0f5ff', border: '#adc6ff', text: '#2f54eb'           },
  orange: { bg: '#fff7e6', border: '#ffd591', text: '#fa8c16'           },
  pink:   { bg: '#fff0f6', border: '#ffadd2', text: '#eb2f96'           },
  gray:   { bg: '#fafafa', border: '#d9d9d9', text: 'rgba(0,0,0,0.85)' },
}

/* ─── Static data ────────────────────────────────────────────────────────── */

const METRICS = [
  { label: 'CTR',         value: '2.48%', delta: '+0.4%', up: true  },
  { label: 'Retention',   value: '64.2%', delta: '- 0%',  up: null  },
  { label: 'ROAS',        value: '4.12x', delta: '1.2x',  up: true  },
  { label: 'Playthrough', value: '18.5s', delta: '+2.1s', up: true  },
]

const AUDIENCE = [
  {
    name: 'Skincare Enthusiast', demo: '25-45, Female', match: '72% Match',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop&crop=face',
    description: 'Beauty-conscious women aged 25–45 who actively seek premium skincare solutions. Motivated by visible results and brand prestige. Engages heavily with "before & after" content and ingredient-led storytelling.',
  },
  {
    name: 'Quality seekers', demo: '30-50, Female', match: '92% Match',
    avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=80&h=80&fit=crop&crop=face',
    description: 'Discerning consumers aged 30–50 who prioritize product efficacy over price. Responds well to scientific proof points, luxury packaging cues, and aspirational lifestyle imagery.',
  },
]

const ISSUES = [
  {
    title: 'Hook Failure: Slow Entrance',
    desc: 'The first 2 seconds lack visual impact. 45% of users drop off before the product reveal. Consider faster motion transitions.',
  },
  {
    title: 'Value Prop Contrast',
    desc: 'Text overlay is difficult to read against the white background of the shoe. Accessibility score: Low.',
  },
  {
    title: 'CTA Clarity',
    desc: 'The "Shop Now" button blends too much with the footer. Increasing the size or using a high-contrast color could boost CTR by 15%.',
  },
]

// AD sample images for card 2 (from Figma asset endpoint)
const AD_SAMPLE_1 = 'https://www.figma.com/api/mcp/asset/dc8aefde-a8a5-428d-b0a5-5502a230c1ab'
const AD_SAMPLE_2 = 'https://www.figma.com/api/mcp/asset/c1b1e351-40c5-400b-82ec-8729e5e3c13d'

const RECO_CARDS: RecoCardData[] = [
  {
    title: 'Strengthen Call-to-Action',
    tags: [{ label: 'CTR', color: 'green' }, { label: 'ROAS', color: 'blue' }],
    evidence: '142 successful benchmarks show clearer buttons drive better intent.',
    outcome: '+18.4% CTR lift',
    samples: [],
    quote: "The current 'Shop Now' button is small. Try a full-width overlay button with 'Experience the Glow' to drive emotional engagement.",
  },
  {
    title: 'Add Lifestyle Context',
    tags: [{ label: 'Thumbstop Rate', color: 'orange' }, { label: 'Hold Rate', color: 'pink' }],
    evidence: 'User data shows higher engagement when product is seen in use.',
    outcome: '+18.4% CTR lift',
    samples: [AD_SAMPLE_1, AD_SAMPLE_2],
    quote: 'Show a parent expressing delight as children excitedly explore the animal facts on XXX wrappers, highlighting family engagement.',
  },
  {
    title: 'Increase Visual Contrast',
    tags: [{ label: 'Hold Rate', color: 'pink' }, { label: 'Watch Time', color: 'gray' }],
    evidence: 'Based on 85 successful cases',
    outcome: 'Potential Engagement: +12%',
    samples: [],
    quote: '"Zoom in on the serum droplet to show consistency. High-viscosity shots increase perceived value in the skincare category."',
  },
]

const AD_LIST = [
  {
    thumb: 'https://images.unsplash.com/photo-1571781565036-d3f759be73e4?w=96&h=96&fit=crop',
    name: 'HR_Glow_Gift_Set_Offer',
    sub: 'Focused on "Limited Gift" an...',
  },
  {
    thumb: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=96&h=96&fit=crop',
    name: 'HR_Glow_Science_Data_Foc...',
    sub: 'Emphasized "Tightening & Pi...',
  },
  {
    thumb: 'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=96&h=96&fit=crop',
    name: 'HR_Glow_CTA_Direct_Action',
    sub: 'Simplified branding copy, Dri...',
  },
]

/* ─── Sub-components ─────────────────────────────────────────────────────── */

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <span
        className="flex-shrink-0 rounded-full"
        style={{ width: 3, height: 16, background: 'var(--color-primary)' }}
      />
      <h3 className="text-sm font-semibold" style={{ color: 'rgba(0,0,0,0.88)' }}>
        {children}
      </h3>
    </div>
  )
}

function RecoTag({ label, color }: { label: string; color: TagColor }) {
  const { bg, border, text } = TAG_COLORS[color]
  return (
    <span
      className="inline-flex items-center border px-2 py-px text-xs rounded"
      style={{ background: bg, borderColor: border, color: text, lineHeight: '20px' }}
    >
      {label}
    </span>
  )
}

function RecoCard({ card }: { card: RecoCardData }) {
  return (
    <div
      className="flex flex-col gap-2 rounded-lg p-[17px] bg-white"
      style={{ border: '1px solid #e7e7e7' }}
    >
      {/* Title row */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold whitespace-nowrap" style={{ color: '#262626' }}>
          {card.title}
        </span>
        <div className="flex items-center gap-2 flex-1 min-w-0">
          {card.tags.map(t => (
            <RecoTag key={t.label} label={t.label} color={t.color} />
          ))}
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 text-sm font-medium flex-shrink-0 cursor-pointer hover:opacity-75 active:opacity-60 transition-opacity"
          style={{ color: '#f66c30' }}
        >
          <IcoSparkles /> Iterate this
        </button>
      </div>

      {/* Details grid */}
      <div
        className="flex items-stretch overflow-hidden rounded"
        style={{ background: '#f9fafb', paddingTop: 4 }}
      >
        <div className="flex-1 px-2 py-2" style={{ borderRight: '1px solid #f0f0f0' }}>
          <p className="text-xs font-semibold mb-0.5" style={{ color: '#8c8c8c' }}>Evidence</p>
          <p className="text-xs leading-[20px]" style={{ color: '#262626' }}>{card.evidence}</p>
        </div>
        <div
          className={cn('flex-1 px-2 py-2', card.samples.length === 0 ? '' : '')}
          style={{ borderRight: card.samples.length > 0 ? '1px solid #f0f0f0' : 'none' }}
        >
          <p className="text-xs font-semibold mb-0.5" style={{ color: '#8c8c8c' }}>Predicted Outcome</p>
          <p className="text-xs font-semibold leading-[20px]" style={{ color: 'rgba(0,0,0,0.88)' }}>
            {card.outcome}
          </p>
        </div>
        {card.samples.length > 0 && (
          <div className="flex-1 px-2 py-2">
            <p className="text-xs font-semibold mb-0.5" style={{ color: '#8c8c8c' }}>AD Sample</p>
            <div className="flex items-center gap-1">
              {card.samples.map((src, i) => (
                <div
                  key={i}
                  className="rounded overflow-hidden flex-shrink-0"
                  style={{
                    width: 40, height: 40,
                    border: '1px solid #f0f0f0',
                    background: '#f3f4f6',
                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                  }}
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Quote */}
      <div className="flex items-center gap-4">
        <div className="flex-shrink-0 rounded-full" style={{ width: 5, height: 44, background: '#e5e7eb' }} />
        <p className="flex-1 text-sm leading-[22px]" style={{ color: '#4b5563' }}>
          {card.quote}
        </p>
        <button
          type="button"
          className="flex-shrink-0 cursor-pointer rounded-md p-1 -m-1 hover:bg-orange-50 active:bg-orange-100 transition-colors"
          style={{ color: '#f66c30' }}
          aria-label="Edit"
        >
          <IcoPencilEdit />
        </button>
      </div>
    </div>
  )
}

/* ─── AudienceMatchCard ──────────────────────────────────────────────────── */

interface AudienceItem {
  name: string
  demo: string
  match: string
  avatar: string
  description: string
}

function AudienceMatchCard({ a }: { a: AudienceItem }) {
  const [isEditing, setIsEditing] = useState(false)

  return (
    <div
      className="flex-1 rounded-lg px-4 py-3 min-w-0 transition-all duration-200"
      style={{ border: '1px solid rgba(0,0,0,0.06)', background: '#fafafa' }}
    >
      {/* ── Top row (always visible) ── */}
      <div className="flex items-center gap-3">
        <img
          src={a.avatar}
          alt={a.name}
          className="rounded-full object-cover flex-shrink-0"
          style={{ width: 36, height: 36 }}
        />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold leading-tight" style={{ color: 'rgba(0,0,0,0.88)' }}>
            {a.name}
          </p>
          <p className="text-xs" style={{ color: 'rgba(0,0,0,0.45)' }}>{a.demo}</p>
        </div>

        {/* Match % — always orange */}
        <span
          className="text-sm font-semibold flex-shrink-0"
          style={{ color: 'var(--color-primary)' }}
        >
          {a.match}
        </span>

        {isEditing ? (
          /* Edit mode actions: Cancel + Save */
          <>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="flex-shrink-0 p-1.5 rounded-md text-gray-400
                hover:text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition-colors cursor-pointer"
              aria-label="Cancel"
            >
              <IcoXSmall />
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="flex-shrink-0 p-1.5 rounded-md text-gray-400
                hover:text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition-colors cursor-pointer"
              aria-label="Save"
            >
              <IcoSave />
            </button>
          </>
        ) : (
          /* Default actions: Trash + Edit */
          <>
            <button
              type="button"
              className="flex-shrink-0 p-1.5 rounded-md text-gray-400
                hover:text-red-500 hover:bg-red-50 active:bg-red-100 transition-colors cursor-pointer"
              aria-label="Delete persona"
            >
              <IcoTrash />
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="flex-shrink-0 p-1.5 rounded-md text-gray-400
                hover:text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition-colors cursor-pointer"
              aria-label="Edit persona"
            >
              <IcoPencilEdit />
            </button>
          </>
        )}
      </div>

      {/* ── Edit expanded area ── */}
      {isEditing && (
        <div className="mt-3">
          <div className="border-t border-gray-100 mb-3" />
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Description
          </label>
          <textarea
            defaultValue={a.description}
            rows={3}
            className="w-full px-3 py-2.5 text-sm text-gray-800 bg-white rounded-lg resize-y outline-none
              transition-all border border-gray-200
              hover:border-gray-300
              focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/10"
            style={{ lineHeight: '22px' }}
          />
        </div>
      )}
    </div>
  )
}

/* ─── Main component ─────────────────────────────────────────────────────── */

export function AIStrategyDrawer({ open, onClose, onTrackInRadar }: AIStrategyDrawerProps) {
  const [hoveredIssue,    setHoveredIssue]    = useState<number | null>(null)
  const [isModalOpen,     setIsModalOpen]     = useState(false)
  const [isRegenerating,  setIsRegenerating]  = useState(false)
  const [showToast,       setShowToast]       = useState(false)
  const [toastVisible,    setToastVisible]    = useState(false)

  // Trigger CSS slide-in one paint after the toast mounts
  useEffect(() => {
    if (showToast) {
      const raf = requestAnimationFrame(() =>
        requestAnimationFrame(() => setToastVisible(true))
      )
      return () => cancelAnimationFrame(raf)
    } else {
      setToastVisible(false)
    }
  }, [showToast])

  const handleRegenerate = () => {
    if (isRegenerating) return
    setIsRegenerating(true)
    setShowToast(true)
    // Regeneration auto-resolves after 2.5 s (stub)
    setTimeout(() => setIsRegenerating(false), 2500)
  }

  const handleDismissToast = () => setShowToast(false)

  const handleTrackInRadar = () => {
    setShowToast(false)
    if (onTrackInRadar) {
      onTrackInRadar()
    } else {
      onClose()
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(0,0,0,0.45)' }}
        onClick={onClose}
      />

      {/* Panel — right-side drawer, flush to the right edge */}
      <div
        className="absolute right-0 top-0 bottom-0 flex flex-col bg-white rounded-l-2xl overflow-hidden"
        style={{
          width: 'calc(100% - 88px)',
          boxShadow: '-8px 0 40px rgba(0,0,0,0.25)',
        }}
      >
        {/* ── Header ── */}
        <header
          className="flex items-center justify-between px-5 flex-shrink-0"
          style={{ height: 56, borderBottom: '1px solid rgba(0,0,0,0.06)' }}
        >
          {/* Left: close + title */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex items-center justify-center w-6 h-6 hover:opacity-70 transition-opacity"
              style={{ color: 'rgba(0,0,0,0.65)' }}
              aria-label="Close"
            >
              <IcoX />
            </button>
            <span className="text-base font-semibold" style={{ color: 'rgba(0,0,0,0.88)' }}>
              Details - Ad name
            </span>
          </div>

          {/* Right: generation time + action buttons */}
          <div className="flex items-center gap-3">

            {/* Generation time */}
            <button
              type="button"
              className="inline-flex items-center gap-1 text-xs font-medium transition-opacity hover:opacity-75"
              style={{ color: 'rgba(0,0,0,0.45)' }}
            >
              <span>Generation time:&nbsp;</span>
              <span style={{ color: 'var(--color-primary)' }}>20:05 Oct 7, 2024</span>
              <span style={{ color: 'var(--color-primary)' }}>
                <IcoChevronDown />
              </span>
            </button>

            {/* Divider */}
            <div className="w-px h-4 bg-gray-200 flex-shrink-0" />

            {/* Re-Generate button — normal / generating states */}
            <button
              type="button"
              onClick={handleRegenerate}
              disabled={isRegenerating}
              className={cn(
                'inline-flex items-center gap-1.5 h-8 px-3.5 rounded-md text-sm font-medium transition-all',
                isRegenerating
                  ? 'cursor-not-allowed'
                  : 'cursor-pointer hover:bg-gray-100',
              )}
              style={
                isRegenerating
                  ? { background: '#f5f5f5', color: 'rgba(0,0,0,0.25)', border: '1px solid rgba(0,0,0,0.06)' }
                  : { border: '1px solid rgba(0,0,0,0.15)', color: 'rgba(0,0,0,0.65)' }
              }
            >
              {isRegenerating ? <IcoLoader /> : <IcoRefresh />}
              {isRegenerating ? 'Generating…' : 'Re-Generate'}
            </button>

            {/* Iterate ads — always active */}
            <button
              type="button"
              className="inline-flex items-center gap-1.5 h-8 px-4 rounded-md text-sm font-medium text-white transition-all hover:brightness-110 active:brightness-95"
              style={{ background: 'var(--color-primary)' }}
              onClick={() => setIsModalOpen(true)}
            >
              <IcoSparkles /> Iterate ads
            </button>

          </div>
        </header>

        {/* ── Body ── */}
        <div className="flex flex-1 overflow-hidden">

          {/* ── Left column: Ad Preview ── */}
          <div
            className="flex-shrink-0 flex flex-col overflow-y-auto p-4"
            style={{ width: 280, borderRight: '1px solid rgba(0,0,0,0.06)' }}
          >
            {/* Ad name */}
            <p className="text-xs mb-0.5" style={{ color: 'rgba(0,0,0,0.45)' }}>Ad name</p>
            <p className="text-sm font-semibold mb-3 leading-tight" style={{ color: 'rgba(0,0,0,0.88)' }}>
              HR_Prodigy_Cellglow_Gold_Static
            </p>

            {/* Main image with numbered badges */}
            <div className="relative rounded-lg overflow-hidden mb-3 flex-shrink-0" style={{ height: 320 }}>
              <img
                src="https://images.unsplash.com/photo-1571781565036-d3f759be73e4?w=560&h=640&fit=crop&crop=center"
                alt="Ad preview"
                className="w-full h-full object-cover"
              />
              {/* Numbered hot-spot badges */}
              {[
                { n: 1, top: '18%', right: '20%' },
                { n: 2, top: '52%', right: '12%' },
                { n: 3, top: '75%', left:  '42%' },
              ].map(({ n, top, right, left }) => {
                const active = hoveredIssue === n
                return (
                  <div
                    key={n}
                    className={cn(
                      'absolute flex items-center justify-center rounded-full text-white text-xs font-bold',
                      'transition-all duration-300 ease-in-out',
                      active
                        ? 'scale-125 shadow-lg ring-4 ring-[#FF6B2B]/40'
                        : 'scale-100',
                    )}
                    style={{
                      width: 22, height: 22,
                      background: 'var(--color-primary)',
                      top, right, left,
                      boxShadow: active
                        ? '0 4px 12px rgba(246,108,48,0.55)'
                        : '0 2px 6px rgba(0,0,0,0.35)',
                    }}
                  >
                    {n}
                  </div>
                )
              })}
            </div>

            {/* Ad list */}
            <p className="text-xs font-semibold mb-2" style={{ color: 'rgba(0,0,0,0.45)' }}>
              3 ads
            </p>
            <div className="flex flex-col gap-1">
              {AD_LIST.map((ad, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2 py-1.5 px-2 rounded-lg hover:bg-[var(--color-fill-secondary)] transition-colors"
                >
                  <img
                    src={ad.thumb}
                    alt=""
                    className="rounded flex-shrink-0 object-cover"
                    style={{ width: 32, height: 32, border: '1px solid rgba(0,0,0,0.06)' }}
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-xs font-medium truncate leading-tight"
                      style={{ color: 'rgba(0,0,0,0.88)' }}
                    >
                      {ad.name}
                    </p>
                    <p className="text-xs truncate" style={{ color: 'rgba(0,0,0,0.45)' }}>
                      {ad.sub}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0" style={{ color: 'rgba(0,0,0,0.45)' }}>
                    <button type="button" className="hover:text-[rgba(0,0,0,0.88)] transition-colors" aria-label="Preview">
                      <IcoEye />
                    </button>
                    <button type="button" className="hover:text-[rgba(0,0,0,0.88)] transition-colors" aria-label="Open">
                      <IcoExternalLink />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right column: Strategy details ── */}
          <div className="flex-1 flex flex-col overflow-hidden">

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <div className="flex flex-col gap-7">

                  {/* ── Performance metrics ── */}
                  <section>
                    <SectionHeader>Performance</SectionHeader>
                    <div className="grid grid-cols-4 gap-4">
                      {METRICS.map(m => (
                        <div key={m.label}>
                          <p className="text-xs font-semibold mb-1" style={{ color: 'rgba(0,0,0,0.45)' }}>
                            {m.label}
                          </p>
                          <div className="flex items-center gap-2">
                            <span className="text-base font-semibold" style={{ color: 'rgba(0,0,0,0.88)' }}>
                              {m.value}
                            </span>
                            {m.up === true && (
                              <span
                                className="inline-flex items-center gap-0.5 text-xs font-medium"
                                style={{ color: '#52c41a' }}
                              >
                                <IcoTrendUp /> {m.delta}
                              </span>
                            )}
                            {m.up === false && (
                              <span
                                className="inline-flex items-center gap-0.5 text-xs font-medium"
                                style={{ color: '#ff4d4f' }}
                              >
                                <IcoTrendDown /> {m.delta}
                              </span>
                            )}
                            {m.up === null && (
                              <span className="text-xs" style={{ color: 'rgba(0,0,0,0.45)' }}>
                                {m.delta}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* ── Audience Match ── */}
                  <section>
                    <SectionHeader>Audience Match</SectionHeader>
                    <div className="flex items-start gap-4">
                      {AUDIENCE.map(a => (
                        <AudienceMatchCard key={a.name} a={a} />
                      ))}
                    </div>
                  </section>

                  {/* ── Top Issues ── */}
                  <section>
                    <SectionHeader>Top Issues Identified</SectionHeader>
                    <div className="flex flex-col gap-1">
                      {ISSUES.map((issue, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-3 px-2 py-2 rounded-lg cursor-pointer transition-colors hover:bg-gray-50"
                          onMouseEnter={() => setHoveredIssue(i + 1)}
                          onMouseLeave={() => setHoveredIssue(null)}
                        >
                          {/* Number badge */}
                          <span
                            className="flex-shrink-0 flex items-center justify-center w-6 h-6 rounded text-xs font-bold transition-colors"
                            style={{
                              background: hoveredIssue === i + 1 ? '#ffe0cc' : '#fff2ec',
                              color: 'var(--color-primary)',
                            }}
                          >
                            {i + 1}
                          </span>
                          <div>
                            <p className="text-sm font-semibold mb-0.5" style={{ color: 'rgba(0,0,0,0.88)' }}>
                              {issue.title}
                            </p>
                            <p className="text-sm leading-[22px]" style={{ color: 'rgba(0,0,0,0.65)' }}>
                              {issue.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* ── Recommendations ── */}
                  <section>
                    <SectionHeader>
                      Recommendations{' '}
                      <span className="font-normal text-xs" style={{ color: 'rgba(0,0,0,0.45)' }}>
                        (Ordered by priority)
                      </span>
                    </SectionHeader>
                    <div className="flex flex-col gap-3 pb-2">
                      {RECO_CARDS.map((card, i) => (
                        <RecoCard key={i} card={card} />
                      ))}
                    </div>
                  </section>

                  {/* ── Footer ── */}
                  <div
                    className="flex flex-col items-center gap-3 pt-4 pb-6"
                    style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}
                  >
                    <p className="text-sm font-medium" style={{ color: 'rgba(0,0,0,0.88)' }}>
                      Is this helpful to you?
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 h-8 px-5 rounded-full text-sm cursor-pointer transition-colors hover:bg-gray-100 active:bg-gray-200"
                        style={{ border: '1px solid rgba(0,0,0,0.15)', color: 'rgba(0,0,0,0.88)' }}
                      >
                        👍 Helpful
                      </button>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 h-8 px-5 rounded-full text-sm cursor-pointer transition-colors hover:bg-gray-100 active:bg-gray-200"
                        style={{ border: '1px solid rgba(0,0,0,0.15)', color: 'rgba(0,0,0,0.88)' }}
                      >
                        👎 Not helpful
                      </button>
                    </div>
                  </div>

                </div>
            </div>
          </div>
        </div>
      </div>

      <AdContextModal open={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* ── Regeneration Toast ── */}
      {showToast && (
        <div
          className="fixed top-24 right-8 z-[60] w-[480px] bg-white rounded-xl border border-gray-100 p-5 transition-all duration-300 ease-out"
          style={{
            boxShadow: '0 20px 60px rgba(0,0,0,0.14), 0 4px 16px rgba(0,0,0,0.08)',
            opacity: toastVisible ? 1 : 0,
            transform: toastVisible ? 'translateY(0)' : 'translateY(-12px)',
          }}
          role="status"
          aria-live="polite"
        >
          {/* Header row */}
          <div className="flex items-start justify-between gap-3">
            <p className="text-[15px] font-semibold text-gray-900 leading-snug">
              Generating new creative variants..
            </p>
            <button
              type="button"
              onClick={handleDismissToast}
              className="flex-shrink-0 flex items-center justify-center w-5 h-5 mt-0.5 rounded
                text-gray-400 hover:text-gray-600 hover:bg-gray-100 active:bg-gray-200 transition-colors cursor-pointer"
              aria-label="Dismiss"
            >
              <IcoXSmall />
            </button>
          </div>

          {/* Body */}
          <p className="text-sm text-gray-500 mt-2 mb-5 leading-relaxed">
            AI is reimagining your ad based on your feedback.. This usually takes about 8 minutes.
          </p>

          {/* Action buttons */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleDismissToast}
              className="flex-1 whitespace-nowrap py-2.5 rounded-lg text-sm font-medium text-gray-700 bg-white
                border border-gray-200 hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer"
            >
              Stay on current page
            </button>
            <button
              type="button"
              onClick={handleTrackInRadar}
              className="flex-1 whitespace-nowrap py-2.5 rounded-lg text-sm font-semibold text-white
                hover:brightness-110 active:brightness-95 transition-all cursor-pointer"
              style={{
                background: 'var(--color-primary)',
                boxShadow: '0 1px 4px rgba(0,0,0,0.10)',
              }}
            >
              Track progress in Radar
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
