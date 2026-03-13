'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

/* ─── SVG Icons ─────────────────────────────────────────────────────────── */

const IcoInspo = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="9.5"/>
    <path d="M16.5 7.5l-2.12 7.07-7.07 2.12 2.12-7.07 7.07-2.12z" strokeLinejoin="round" strokeLinecap="round"/>
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>
  </svg>
)
const IcoAnalytics = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="12" width="5" height="9" rx="1"/>
    <rect x="9.5" y="7" width="5" height="14" rx="1"/>
    <rect x="17" y="3" width="5" height="18" rx="1"/>
  </svg>
)
const IcoCreation = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 2a7 7 0 0 1 7 7c0 2.5-1.3 4.7-3.3 6V17H8.3V15A7 7 0 0 1 5 9a7 7 0 0 1 7-7z"/>
    <path d="M8.3 19.5h7.4M9.3 22h5.4" strokeLinecap="round"/>
  </svg>
)
const IcoAssets = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="6" width="15" height="12" rx="2"/>
    <path d="M17 9.5l5-3v11l-5-3" strokeLinejoin="round"/>
  </svg>
)
const IcoBrands = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 11h18M3 11V7l4-4h10l4 4v4M3 11v9a1 1 0 001 1h16a1 1 0 001-1v-9" strokeLinejoin="round"/>
    <path d="M9 22V16h6v6" strokeLinejoin="round"/>
  </svg>
)
const IcoMeta = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1.6 8c0-2.8 1.4-5 3.1-5C6 3 7.2 4.8 8 6.5 8.8 4.8 10 3 11.3 3c1.7 0 3.1 2.2 3.1 5s-1.4 4.5-3.1 4.5C9.7 12.5 8.5 10.7 7.8 9c-.7 1.7-1.9 3.5-3.1 3.5C3 12.5 1.6 10.8 1.6 8z"/>
  </svg>
)
const IcoTikTok = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor">
    <path d="M9.7 1H7.5v8a1.5 1.5 0 1 1-1.5-1.5c.15 0 .3.02.45.05V5.4A3.7 3.7 0 1 0 10 8.9V5.1A5.4 5.4 0 0 0 13 6.3V4.1A3.5 3.5 0 0 1 9.7 1z"/>
  </svg>
)
const IcoCaretRight = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
    <path d="M4 2.5L8 6l-4 3.5V2.5z"/>
  </svg>
)
const IcoCaretDown = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
    <path d="M2.5 4L6 8l3.5-4H2.5z"/>
  </svg>
)
const IcoPlus = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <path d="M7 2v10M2 7h10"/>
  </svg>
)
const IcoPanel = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
    <rect x="1.5" y="1.5" width="13" height="13" rx="2"/>
    <path d="M5.5 1.5v13"/>
  </svg>
)

/* ─── Data ───────────────────────────────────────────────────────────────── */

const NAV = [
  { key: 'inspo',     label: 'Inspo',     href: '/inspo',     Icon: IcoInspo     },
  { key: 'analytics', label: 'Analytics', href: '/analytics', Icon: IcoAnalytics },
  { key: 'creation',  label: 'Creation',  href: '/creation',  Icon: IcoCreation  },
  { key: 'assets',    label: 'Assets',    href: '/assets',    Icon: IcoAssets    },
  { key: 'brands',    label: 'Brands',    href: '/brands',    Icon: IcoBrands    },
]

const ACCOUNTS = [
  {
    id: 'lipsum', name: 'Lipsum Brand', IconBrand: IcoMeta, isMeta: true,
    children: [{ id: 'sys', label: 'System reports' }, { id: 'custom', label: 'Custom reports' }],
  },
  { id: 'true-tt',   name: 'True Classic', IconBrand: IcoTikTok, isMeta: false, children: [] },
  { id: 'true-meta', name: 'True Classic', IconBrand: IcoMeta,   isMeta: true,  children: [] },
  { id: 'pulse',     name: 'Pulse',        IconBrand: IcoMeta,   isMeta: true,  children: [] },
]

/* ─── Component ──────────────────────────────────────────────────────────── */

export function AppSidebar() {
  const pathname  = usePathname()
  const activeKey = NAV.find(n => pathname.startsWith(n.href))?.key ?? 'analytics'
  const [expanded, setExpanded] = useState(['lipsum'])
  const [selected]              = useState('lipsum')

  const toggle = (id: string) =>
    setExpanded(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id])

  return (
    <aside className="flex h-screen flex-shrink-0">
      {/* ── Icon rail (64 px) ── */}
      <div
        className="relative flex w-16 flex-col items-center pt-3 pb-4 flex-shrink-0 overflow-hidden"
        style={{
          background: 'radial-gradient(circle at 100% 100%, rgba(75,26,5,1) 0%, rgba(57,25,14,1) 25%, rgba(39,25,23,1) 50%, rgba(22,24,32,1) 75%, rgba(4,23,41,1) 100%)',
          borderRight: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        {/* Avatar */}
        <div
          className="mb-2 flex h-8 w-8 items-center justify-center rounded text-xs font-bold text-white flex-shrink-0"
          style={{ background: 'var(--color-primary)' }}
        >
          DF
        </div>

        {/* Nav */}
        <nav className="flex flex-1 flex-col items-center gap-0.5 w-full px-1 mt-1">
          {NAV.map(({ key, label, href, Icon }) => {
            const active = key === activeKey
            return (
              <Link
                key={key}
                href={href}
                className="flex flex-col items-center gap-1 w-full pt-2 pb-1.5 rounded-lg transition-colors"
                style={{ color: active ? '#ffffff' : 'rgba(255,255,255,0.65)' }}
              >
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-lg transition-colors"
                  style={active ? { background: 'rgba(255,255,255,0.15)' } : {}}
                >
                  <Icon />
                </div>
                <span
                  className="text-[10px] leading-none tracking-tight font-semibold"
                  style={{ color: active ? '#ffffff' : 'rgba(255,255,255,0.65)' }}
                >
                  {label}
                </span>
              </Link>
            )
          })}
        </nav>

        {/* Bottom warm glow */}
        <div
          className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 120%, rgba(180,60,0,0.35) 0%, transparent 70%)' }}
        />
      </div>

      {/* ── Account tree (264 px) ── */}
      <div
        className="relative flex w-[264px] flex-col flex-shrink-0 overflow-hidden"
        style={{
          background: 'radial-gradient(circle at 100% 100%, rgba(75,26,5,1) 0%, rgba(57,25,14,1) 25%, rgba(39,25,23,1) 50%, rgba(22,24,32,1) 75%, rgba(4,23,41,1) 100%)',
          borderRight: '1px solid rgba(0,0,0,0.15)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-3 h-[60px] flex-shrink-0">
          <span className="text-sm font-semibold text-white">Analytics</span>
          <button className="text-[rgba(255,255,255,0.45)] hover:text-white transition-colors">
            <IcoPanel />
          </button>
        </div>

        {/* Accounts label */}
        <div className="flex items-center justify-between px-3 mb-1">
          <span className="text-xs font-semibold" style={{ color: 'rgba(255,255,255,0.5)' }}>Accounts(4)</span>
          <button className="text-[rgba(255,255,255,0.45)] hover:text-white transition-colors">
            <IcoPlus />
          </button>
        </div>

        {/* Tree */}
        <div className="flex-1 overflow-y-auto pt-1 pb-2">
          {ACCOUNTS.map(acct => {
            const { IconBrand } = acct
            const isExpanded = expanded.includes(acct.id)
            const isSelected = acct.id === selected

            return (
              <div key={acct.id}>
                <button
                  onClick={() => toggle(acct.id)}
                  className={cn(
                    'flex w-[calc(100%-8px)] mx-1 items-center gap-1.5 py-2 px-2 rounded text-sm text-left transition-colors',
                    isSelected ? 'text-white' : 'text-[rgba(255,255,255,0.65)] hover:text-white'
                  )}
                  style={isSelected ? { background: 'rgba(255,255,255,0.08)' } : {}}
                >
                  <span className="w-3 flex-shrink-0" style={{ color: isSelected ? '#8C8C8C' : '#404040' }}>
                    {isExpanded ? <IcoCaretDown /> : <IcoCaretRight />}
                  </span>
                  <span
                    className="flex-shrink-0"
                    style={{ color: isSelected ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.65)' }}
                  >
                    <IconBrand />
                  </span>
                  <span className="flex-1 truncate font-medium text-sm">{acct.name}</span>
                </button>

                {isExpanded && acct.children.map(c => (
                  <button
                    key={c.id}
                    className="flex w-full items-center gap-1 pl-9 pr-3 py-2 text-sm text-left transition-colors"
                    style={{ color: 'rgba(255,255,255,0.5)' }}
                  >
                    <span className="flex-shrink-0" style={{ color: 'rgba(255,255,255,0.3)' }}><IcoCaretRight /></span>
                    <span className="truncate">{c.label}</span>
                  </button>
                ))}
              </div>
            )
          })}
        </div>

        {/* Bottom gradient glow */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 50% 130%, rgba(160,50,0,0.4) 0%, transparent 65%)' }}
        />
      </div>
    </aside>
  )
}
