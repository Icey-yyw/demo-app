'use client'

import { useState, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/* ─── Icons ──────────────────────────────────────────────────────────────── */

const IcoX = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M3 3l10 10M13 3L3 13"/>
  </svg>
)
const IcoXSmall = () => (
  <svg width="8" height="8" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M2 2l6 6M8 2L2 8"/>
  </svg>
)
const IcoChevronDown = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.5 4.5L6 8l3.5-3.5"/>
  </svg>
)
const IcoPlus = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <path d="M6 1v10M1 6h10"/>
  </svg>
)
const IcoSparkles = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>
    <path d="M20 3v4M22 5h-4M4 17v2M5 18H3"/>
  </svg>
)
const IcoInfo = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="8" cy="8" r="6.5"/>
    <path d="M8 7.5v4M8 5v.5" strokeLinecap="round"/>
  </svg>
)
const IcoLink = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
  </svg>
)
const IcoUpload = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
)
const IcoLoader = () => (
  <svg
    width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.5" strokeLinecap="round"
    className="animate-spin"
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
)
const IcoCheck = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 6l3 3 5-5"/>
  </svg>
)

/* ─── Types ──────────────────────────────────────────────────────────────── */

type BodyTab     = 'ai-fill' | 'url-brief'
type AspectRatio = '9:16' | '1:1' | '16:9'
type UrlTabState = 'idle' | 'generating' | 'generated'

export interface AdContextModalProps {
  open: boolean
  onClose: () => void
}

/* ─── Shared control styles ──────────────────────────────────────────────── */

const inputCls = [
  'w-full h-9 px-3 text-sm text-gray-800 bg-white rounded-lg outline-none transition-all',
  'border border-gray-200 placeholder-gray-400',
  'hover:border-gray-300',
  'focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/10',
].join(' ')

/* ─── Layout primitives ──────────────────────────────────────────────────── */

function FormRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid items-start" style={{ gridTemplateColumns: '104px 1fr', columnGap: 24 }}>
      <span className="pt-[9px] text-sm font-semibold text-gray-700 leading-tight">{label}</span>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-medium text-gray-500 mb-1.5">{children}</p>
}

function StyledInput({ placeholder, defaultValue }: { placeholder?: string; defaultValue?: string }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      defaultValue={defaultValue}
      className={inputCls}
    />
  )
}

/* ─── Custom Select (escapes overflow-y-auto via fixed positioning) ───────── */

interface SelectOption { value: string; label: string }
interface CustomSelectProps {
  options: SelectOption[]
  defaultValue?: string
  compact?: boolean
  disabled?: boolean
}

function CustomSelect({ options, defaultValue, compact = false, disabled = false }: CustomSelectProps) {
  const [isOpen,    setIsOpen]    = useState(false)
  const [selected,  setSelected]  = useState<SelectOption>(
    options.find(o => o.value === defaultValue) ?? options[0]
  )
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>({})
  const triggerRef = useRef<HTMLButtonElement>(null)

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return
    const handle = (e: MouseEvent) => {
      if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [isOpen])

  const toggleOpen = () => {
    if (disabled) return
    if (isOpen) { setIsOpen(false); return }
    // Calculate fixed position so the menu escapes any overflow:hidden/auto ancestor
    if (triggerRef.current) {
      const r = triggerRef.current.getBoundingClientRect()
      setMenuStyle({ top: r.bottom + 4, left: r.left, width: r.width, zIndex: 9999 })
    }
    setIsOpen(true)
  }

  return (
    <div className="relative w-full">
      <button
        ref={triggerRef}
        type="button"
        onClick={toggleOpen}
        disabled={disabled}
        className={cn(
          'w-full pl-3 pr-8 text-gray-800 bg-white rounded-lg',
          'flex items-center outline-none transition-all border cursor-pointer',
          compact ? 'h-8 text-xs font-medium' : 'h-9 text-sm',
          isOpen
            ? 'border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/10'
            : 'border-gray-200 hover:border-gray-300',
          disabled && 'opacity-40 cursor-not-allowed',
        )}
      >
        <span className="flex-1 truncate text-left">{selected?.label}</span>
        <span
          className={cn(
            'absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none transition-transform duration-150',
            isOpen && 'rotate-180',
          )}
        >
          <IcoChevronDown />
        </span>
      </button>

      {/* Dropdown menu — rendered at fixed viewport coords, never clipped */}
      {isOpen && (
        <div
          className="bg-white border border-gray-100 rounded-lg overflow-hidden"
          style={{ position: 'fixed', ...menuStyle, boxShadow: '0 8px 24px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)' }}
        >
          {options.map(opt => {
            const isSel = opt.value === selected?.value
            return (
              <div
                key={opt.value}
                onMouseDown={() => { setSelected(opt); setIsOpen(false) }}
                className={cn(
                  'flex items-center gap-2 px-3 py-[9px] text-sm cursor-pointer transition-colors select-none',
                  isSel ? 'text-[var(--color-primary)] bg-[#FFF4EF]' : 'text-gray-700 hover:bg-gray-50',
                )}
              >
                <span className={cn('flex-shrink-0 w-4', !isSel && 'opacity-0')}>
                  <IcoCheck />
                </span>
                {opt.label}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

/* ─── Shared form content (used by both Tab 1 and Tab 2 generated state) ── */

interface ContextFieldsProps {
  tags: string[]
  setTags: (fn: (prev: string[]) => string[]) => void
}

function ContextFields({ tags, setTags }: ContextFieldsProps) {
  const PRODUCT_THUMBS = [
    'https://images.unsplash.com/photo-1571781565036-d3f759be73e4?w=120&h=120&fit=crop',
    'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=120&h=120&fit=crop',
    'https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?w=120&h=120&fit=crop',
    'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=120&h=120&fit=crop',
  ]
  const CONTEXT_BULLETS: { title: string; desc: string }[] = [
    { title: "Helena Rubinstein's:", desc: 'Prodigy Cellglow is a premium anti-aging skincare line' },
    { title: 'Key Benefit:',         desc: 'Instantly illuminates and tightens the skin for a lifted, youthful glow' },
    { title: 'Hero Ingredient:',     desc: 'Edelweiss Stem Cell extract + Cellosome™ technology' },
    { title: 'Target Audience:',     desc: 'Sophisticated women aged 35–55, premium beauty consumers' },
    { title: 'Tone:',                desc: 'Luxurious, scientific, aspirational' },
    { title: 'Campaign Goal:',       desc: 'Drive awareness and conversions for the Gold Static SKU' },
  ]

  return (
    <div className="flex flex-col gap-4">
      {/* Product name + Ad objective */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <FieldLabel>Product name</FieldLabel>
          <StyledInput defaultValue="HR Prodigy Cellglow Gold" />
        </div>
        <div>
          <FieldLabel>Ad objective</FieldLabel>
          <CustomSelect
            defaultValue="sales"
            options={[
              { value: 'sales',       label: 'Sales'       },
              { value: 'awareness',   label: 'Awareness'   },
              { value: 'traffic',     label: 'Traffic'     },
              { value: 'engagement',  label: 'Engagement'  },
            ]}
          />
        </div>
      </div>

      {/* Context briefing */}
      <div>
        <FieldLabel>Context briefing</FieldLabel>
        <div
          className="w-full px-3 py-2.5 bg-white rounded-lg border border-gray-200
            hover:border-gray-300 transition-colors"
          style={{ lineHeight: '22px' }}
        >
          {CONTEXT_BULLETS.map(({ title, desc }) => (
            <p key={title} className="text-sm text-gray-700 leading-[22px]">
              {'• '}
              <strong className="font-semibold text-gray-800">{title}</strong>
              {' '}{desc}
            </p>
          ))}
        </div>
      </div>

      {/* Quick Tags */}
      <div>
        <FieldLabel>Quick Tags (USP)</FieldLabel>
        <div className="flex flex-wrap items-center gap-2">
          {tags.map(tag => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 px-3 h-[26px] text-xs font-medium
                text-gray-700 bg-gray-50 border border-gray-200 rounded-full
                cursor-default hover:bg-gray-100 transition-colors"
            >
              {tag}
              <button
                type="button"
                onClick={() => setTags(prev => prev.filter(t => t !== tag))}
                className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors leading-none"
                aria-label={`Remove ${tag}`}
              >
                <IcoXSmall />
              </button>
            </span>
          ))}
          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 h-[26px] text-xs font-medium
              text-gray-400 rounded-full cursor-pointer
              hover:bg-gray-50 hover:text-gray-500 active:bg-gray-100 transition-colors"
            style={{ border: '1.5px dashed #d1d5db' }}
          >
            <IcoPlus /> New Tag
          </button>
        </div>
      </div>

      {/* Product images */}
      <div>
        <FieldLabel>Product images (≤4)</FieldLabel>
        <div className="flex items-center gap-2.5">
          {PRODUCT_THUMBS.map((src, i) => (
            <div
              key={i}
              className="rounded-xl overflow-hidden flex-shrink-0 border border-gray-100
                cursor-pointer hover:opacity-90 hover:border-gray-200 transition-all"
              style={{ width: 66, height: 66, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}
            >
              <img src={src} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-2 leading-[18px]">
          Product images will be incorporated into the creative where relevant.
        </p>
      </div>
    </div>
  )
}

interface StyleFieldsProps {
  aspectRatio: AspectRatio
  setAspectRatio: (v: AspectRatio) => void
  fontsWarning: boolean
  setFontsWarning: (v: boolean) => void
}

function StyleFields({ aspectRatio, setAspectRatio, fontsWarning, setFontsWarning }: StyleFieldsProps) {
  const RATIO_CARDS: { value: AspectRatio; label: string; w: number; h: number }[] = [
    { value: '9:16', label: '9:16', w: 18, h: 30 },
    { value: '1:1',  label: '1:1',  w: 24, h: 24 },
    { value: '16:9', label: '16:9', w: 32, h: 18 },
  ]
  const COLORS = [
    { name: 'Beige',      hex: '#F2E8D5' },
    { name: 'Gray',       hex: '#9CA3AF' },
    { name: 'Light Blue', hex: '#C9DCF0' },
  ]

  return (
    <div className="flex flex-col gap-4">
      {/* Colors */}
      <div>
        <FieldLabel>Colors</FieldLabel>
        <div className="flex items-center gap-3">
          {COLORS.map(c => (
            <div
              key={c.name}
              className="rounded-md flex-shrink-0 cursor-pointer hover:scale-105 active:scale-95 transition-transform"
              style={{
                width: 38, height: 38,
                background: c.hex,
                border: '1px solid rgba(0,0,0,0.09)',
                boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
              }}
              title={c.name}
            />
          ))}
          <button
            type="button"
            className="flex items-center justify-center rounded-md flex-shrink-0 text-gray-400 cursor-pointer
              hover:bg-gray-50 hover:text-gray-600 active:bg-gray-100 transition-colors"
            style={{ width: 38, height: 38, border: '1.5px dashed #d1d5db' }}
            aria-label="Add color"
          >
            <IcoPlus />
          </button>
        </div>
      </div>

      {/* Brand fonts */}
      <div>
        <FieldLabel>Brand fonts</FieldLabel>
        <div className="flex flex-col gap-2">
          <div className="grid grid-cols-3 gap-2">
            <CustomSelect compact defaultValue="headline" options={[
              { value: 'headline', label: 'Headline' },
              { value: 'body',     label: 'Body'     },
              { value: 'display',  label: 'Display'  },
            ]} />
            <CustomSelect compact defaultValue="inter" options={[
              { value: 'inter',      label: 'Inter'      },
              { value: 'roboto',     label: 'Roboto'     },
              { value: 'helvetica',  label: 'Helvetica'  },
              { value: 'garamond',   label: 'Garamond'   },
            ]} />
            <CustomSelect compact defaultValue="bold" options={[
              { value: 'bold',     label: 'Bold'     },
              { value: 'semibold', label: 'SemiBold' },
              { value: 'medium',   label: 'Medium'   },
              { value: 'regular',  label: 'Regular'  },
              { value: 'light',    label: 'Light'    },
            ]} />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <CustomSelect compact defaultValue="body" options={[
              { value: 'headline', label: 'Headline' },
              { value: 'body',     label: 'Body'     },
              { value: 'display',  label: 'Display'  },
            ]} />
            <CustomSelect compact defaultValue="inter" options={[
              { value: 'inter',      label: 'Inter'      },
              { value: 'roboto',     label: 'Roboto'     },
              { value: 'helvetica',  label: 'Helvetica'  },
              { value: 'garamond',   label: 'Garamond'   },
            ]} />
            <CustomSelect compact defaultValue="regular" options={[
              { value: 'bold',     label: 'Bold'     },
              { value: 'semibold', label: 'SemiBold' },
              { value: 'medium',   label: 'Medium'   },
              { value: 'regular',  label: 'Regular'  },
              { value: 'light',    label: 'Light'    },
            ]} />
          </div>
          <label className="inline-flex items-center gap-2 cursor-pointer mt-0.5">
            <input
              type="checkbox"
              checked={fontsWarning}
              onChange={e => setFontsWarning(e.target.checked)}
              className="w-3.5 h-3.5 rounded accent-[var(--color-primary)] cursor-pointer"
            />
            <span className="text-xs text-gray-500">Can't find my brand fonts from the options</span>
          </label>
        </div>
      </div>

      {/* Aspect Ratio */}
      <div>
        <FieldLabel>Aspect Ratio</FieldLabel>
        <div className="flex items-center gap-3">
          {RATIO_CARDS.map(r => {
            const active = r.value === aspectRatio
            return (
              <button
                key={r.value}
                type="button"
                onClick={() => setAspectRatio(r.value)}
                className={cn(
                  'flex flex-col items-center justify-center gap-2 py-3.5 rounded-xl cursor-pointer transition-all',
                  active ? 'bg-[#FFF4EF]' : 'bg-white hover:bg-gray-50',
                )}
                style={{
                  border: active ? '2px solid var(--color-primary)' : '1.5px solid #e5e7eb',
                  minWidth: 84,
                  paddingLeft: 16,
                  paddingRight: 16,
                }}
              >
                <div
                  className="rounded-[3px] flex-shrink-0"
                  style={{
                    width: r.w, height: r.h,
                    border: `1.5px solid ${active ? 'var(--color-primary)' : '#adb5bd'}`,
                    background: active ? 'rgba(255,107,43,0.14)' : 'transparent',
                  }}
                />
                <span className={cn('text-xs font-semibold leading-none', active ? 'text-[var(--color-primary)]' : 'text-gray-500')}>
                  {r.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

/* ─── Skeleton screen (mirrors the form structure) ───────────────────────── */

function Skel({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return <div className={cn('animate-pulse rounded-lg bg-gray-100', className)} style={style} />
}

function FormSkeleton() {
  return (
    <div className="flex flex-col gap-5">
      {/* Context skeleton */}
      <div className="grid items-start" style={{ gridTemplateColumns: '104px 1fr', columnGap: 24 }}>
        <Skel className="h-4 w-14 mt-[9px] rounded" />
        <div className="flex flex-col gap-4">
          {/* Name + Objective */}
          <div className="grid grid-cols-2 gap-3">
            {[0, 1].map(i => (
              <div key={i} className="flex flex-col gap-1.5">
                <Skel className="h-3 w-20 rounded" />
                <Skel className="h-9 w-full" />
              </div>
            ))}
          </div>
          {/* Textarea */}
          <div className="flex flex-col gap-1.5">
            <Skel className="h-3 w-28 rounded" />
            <Skel className="h-[132px] w-full" />
          </div>
          {/* Tags */}
          <div className="flex flex-col gap-1.5">
            <Skel className="h-3 w-24 rounded" />
            <div className="flex gap-2">
              <Skel className="h-[26px] w-28 rounded-full" />
              <Skel className="h-[26px] w-40 rounded-full" />
              <Skel className="h-[26px] w-24 rounded-full" />
            </div>
          </div>
          {/* Images */}
          <div className="flex flex-col gap-1.5">
            <Skel className="h-3 w-32 rounded" />
            <div className="flex gap-2.5">
              {[0, 1, 2, 3].map(i => (
                <Skel key={i} className="rounded-xl flex-shrink-0" style={{ width: 66, height: 66 }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100" />

      {/* Style skeleton */}
      <div className="grid items-start" style={{ gridTemplateColumns: '104px 1fr', columnGap: 24 }}>
        <Skel className="h-4 w-10 mt-[9px] rounded" />
        <div className="flex flex-col gap-4">
          {/* Colors */}
          <div className="flex flex-col gap-1.5">
            <Skel className="h-3 w-12 rounded" />
            <div className="flex gap-3">
              {[0, 1, 2, 3].map(i => (
                <Skel key={i} className="rounded-lg flex-shrink-0" style={{ width: 38, height: 38 }} />
              ))}
            </div>
          </div>
          {/* Fonts */}
          <div className="flex flex-col gap-1.5">
            <Skel className="h-3 w-20 rounded" />
            {[0, 1].map(row => (
              <div key={row} className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map(i => <Skel key={i} className="h-8 w-full" />)}
              </div>
            ))}
          </div>
          {/* Aspect ratio */}
          <div className="flex flex-col gap-1.5">
            <Skel className="h-3 w-24 rounded" />
            <div className="flex gap-3">
              {[0, 1, 2].map(i => (
                <Skel key={i} className="rounded-xl flex-shrink-0" style={{ minWidth: 84, height: 90 }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Main component ─────────────────────────────────────────────────────── */

export function AdContextModal({ open, onClose }: AdContextModalProps) {
  const [bodyTab,       setBodyTab]       = useState<BodyTab>('ai-fill')
  const [aspectRatio,   setAspectRatio]   = useState<AspectRatio>('9:16')
  const [tags,          setTags]          = useState(['Instant Radiance', 'Skin Tightening & Plumping', 'Edelweiss Stem Cells'])
  const [fontsWarning,  setFontsWarning]  = useState(false)

  // Tab 2 states
  const [urlTabState,      setUrlTabState]      = useState<UrlTabState>('idle')
  const [generatedVisible, setGeneratedVisible] = useState(false)

  // Fade-in: trigger CSS transition one frame after 'generated' state mounts
  useEffect(() => {
    if (urlTabState === 'generated') {
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setGeneratedVisible(true))
      })
      return () => cancelAnimationFrame(raf)
    } else {
      setGeneratedVisible(false)
    }
  }, [urlTabState])

  // Reset Tab 2 when switching away
  useEffect(() => {
    if (bodyTab !== 'url-brief') {
      setUrlTabState('idle')
      setGeneratedVisible(false)
    }
  }, [bodyTab])

  const handleGenerate = () => {
    setUrlTabState('generating')
    setTimeout(() => setUrlTabState('generated'), 1500)
  }

  // Footer button is disabled on Tab 2 until generation completes
  const footerDisabled = bodyTab === 'url-brief' && urlTabState !== 'generated'

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center px-4"
      style={{ background: 'rgba(0,0,0,0.45)' }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal container */}
      <div
        className="relative z-10 flex flex-col bg-white rounded-2xl w-full"
        style={{
          maxWidth: 748,
          height: '85vh',
          boxShadow: '0 24px 80px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)',
        }}
      >

        {/* ── Header ── */}
        <div className="flex items-center justify-between px-6 h-[56px] flex-shrink-0 border-b border-gray-100">
          <span className="text-[15px] font-semibold text-gray-900">Ad context</span>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center w-7 h-7 rounded-lg text-gray-400
              hover:text-gray-700 hover:bg-gray-100 active:bg-gray-200 transition-colors"
            aria-label="Close"
          >
            <IcoX />
          </button>
        </div>

        {/* ── Tabs ── */}
        <div className="flex items-center gap-7 px-6 flex-shrink-0 border-b border-gray-100">
          {([
            { key: 'ai-fill',   label: 'AI Context Auto-filling'      },
            { key: 'url-brief', label: 'Generate from URL / Ad brief' },
          ] as { key: BodyTab; label: string }[]).map(t => {
            const active = t.key === bodyTab
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setBodyTab(t.key)}
                className={cn(
                  'text-sm py-3.5 cursor-pointer transition-colors whitespace-nowrap',
                  active
                    ? 'font-semibold text-[var(--color-primary)]'
                    : 'font-medium text-gray-500 hover:text-gray-800',
                )}
                style={{
                  borderBottom: `2px solid ${active ? 'var(--color-primary)' : 'transparent'}`,
                  marginBottom: -1,
                }}
              >
                {t.label}
              </button>
            )
          })}
        </div>

        {/* ── Body (scrollable) ── */}
        <div className="flex-1 overflow-y-auto px-6 pt-5 pb-6">

          {/* ══════════════════════════════════════════════════
              TAB 1 — AI Context Auto-filling
          ══════════════════════════════════════════════════ */}
          {bodyTab === 'ai-fill' && (
            <div className="flex flex-col gap-5">
              <FormRow label="Context">
                <ContextFields tags={tags} setTags={setTags} />
              </FormRow>
              <div className="border-t border-gray-100" />
              <FormRow label="Style">
                <StyleFields
                  aspectRatio={aspectRatio}
                  setAspectRatio={setAspectRatio}
                  fontsWarning={fontsWarning}
                  setFontsWarning={setFontsWarning}
                />
              </FormRow>
              <div className="h-2" />
            </div>
          )}

          {/* ══════════════════════════════════════════════════
              TAB 2 — Generate from URL / Ad brief
          ══════════════════════════════════════════════════ */}
          {bodyTab === 'url-brief' && (
            <div className="flex flex-col gap-5">

              {/* ── Import section (always visible) ── */}
              <FormRow label="Import">
                <div className="flex flex-col gap-3">

                  {/* URL input row */}
                  <div>
                    <FieldLabel>Import from URL</FieldLabel>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                          <IcoLink />
                        </span>
                        <input
                          type="url"
                          placeholder="https://yourwebsite.com/product-page"
                          className={cn(inputCls, 'pl-9')}
                        />
                      </div>
                      <button
                        type="button"
                        className="h-9 px-4 rounded-lg text-sm font-medium text-gray-700 bg-white border border-gray-200
                          hover:bg-gray-50 hover:border-gray-300 active:bg-gray-100 transition-colors whitespace-nowrap flex-shrink-0"
                      >
                        Import
                      </button>
                    </div>
                  </div>

                  {/* OR divider */}
                  <div className="flex items-center gap-3">
                    <div className="flex-1 border-t border-gray-200" />
                    <span className="text-xs font-medium text-gray-400 flex-shrink-0">or</span>
                    <div className="flex-1 border-t border-gray-200" />
                  </div>

                  {/* Upload drop zone */}
                  <div>
                    <FieldLabel>Upload ad brief</FieldLabel>
                    <label
                      className="flex flex-col items-center justify-center gap-2 w-full py-8 rounded-xl cursor-pointer
                        bg-gray-50 transition-colors hover:bg-gray-100 active:bg-gray-100"
                      style={{ border: '1.5px dashed #d1d5db' }}
                    >
                      <input type="file" className="sr-only" accept=".pdf,.doc,.docx,.txt" />
                      <span className="text-gray-400">
                        <IcoUpload />
                      </span>
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-700">
                          Click to upload
                          <span className="font-normal text-gray-500"> or drag and drop</span>
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">PDF, DOC, DOCX, TXT (max 10MB)</p>
                      </div>
                    </label>
                  </div>

                  {/* Generate trigger button */}
                  <button
                    type="button"
                    onClick={handleGenerate}
                    disabled={urlTabState === 'generating'}
                    className={cn(
                      'w-full h-9 rounded-lg text-sm font-semibold text-white transition-all',
                      'inline-flex items-center justify-center gap-2',
                      urlTabState === 'generating'
                        ? 'opacity-80 cursor-not-allowed'
                        : 'hover:brightness-110 active:brightness-95 active:scale-[0.99] cursor-pointer',
                    )}
                    style={{ background: 'var(--color-primary)' }}
                  >
                    {urlTabState === 'generating' ? (
                      <>
                        <IcoLoader />
                        Generating…
                      </>
                    ) : (
                      <>
                        <IcoSparkles />
                        {urlTabState === 'generated' ? 'Re-generate context' : 'Generate context'}
                      </>
                    )}
                  </button>
                </div>
              </FormRow>

              {/* ── Skeleton (during generating) ── */}
              {urlTabState === 'generating' && (
                <>
                  <div className="border-t border-gray-100" />
                  <FormSkeleton />
                </>
              )}

              {/* ── Generated form (after generation, fades in) ── */}
              {urlTabState === 'generated' && (
                <div
                  className="flex flex-col gap-5 transition-all duration-500 ease-out"
                  style={{
                    opacity: generatedVisible ? 1 : 0,
                    transform: generatedVisible ? 'translateY(0)' : 'translateY(10px)',
                  }}
                >
                  <div className="border-t border-gray-100" />
                  <FormRow label="Context">
                    <ContextFields tags={tags} setTags={setTags} />
                  </FormRow>
                  <div className="border-t border-gray-100" />
                  <FormRow label="Style">
                    <StyleFields
                      aspectRatio={aspectRatio}
                      setAspectRatio={setAspectRatio}
                      fontsWarning={fontsWarning}
                      setFontsWarning={setFontsWarning}
                    />
                  </FormRow>
                </div>
              )}

              <div className="h-2" />
            </div>
          )}
        </div>

        {/* ── Footer ── */}
        <div className="flex items-center justify-between px-6 py-[14px] flex-shrink-0 bg-white rounded-b-2xl border-t border-gray-100">

          {/* Batch size */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">Batch size</span>
            <span className="text-gray-400 flex-shrink-0 mt-px"><IcoInfo /></span>
            <div className="ml-1" style={{ minWidth: 60 }}>
              <CustomSelect
                compact
                defaultValue="4"
                disabled={footerDisabled}
                options={[1, 2, 3, 4, 6, 8].map(n => ({ value: String(n), label: String(n) }))}
              />
            </div>
          </div>

          {/* Generate image ad button */}
          <button
            type="button"
            disabled={footerDisabled}
            className={cn(
              'inline-flex items-center gap-2 h-9 px-6 rounded-lg text-sm font-semibold text-white transition-all',
              footerDisabled
                ? 'opacity-40 cursor-not-allowed'
                : 'cursor-pointer hover:brightness-110 active:brightness-95 active:scale-[0.98]',
            )}
            style={{ background: 'var(--color-primary)' }}
          >
            <IcoSparkles />
            Generate image ad
          </button>

        </div>
      </div>
    </div>
  )
}
