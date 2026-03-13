'use client'

import { cn } from '@/lib/utils'

export interface TabItem {
  key: string
  label: React.ReactNode
}

export interface TabsProps {
  items: TabItem[]
  activeKey: string
  onChange: (key: string) => void
  className?: string
}

export function Tabs({ items, activeKey, onChange, className }: TabsProps) {
  return (
    <div className={cn('flex items-center', className)}>
      {items.map(item => {
        const active = item.key === activeKey
        return (
          <button
            key={item.key}
            onClick={() => onChange(item.key)}
            className={cn(
              'relative px-4 py-3 text-sm transition-colors',
              active
                ? 'text-[var(--color-primary)] font-medium'
                : 'text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)]',
            )}
          >
            {item.label}
            {active && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--color-primary)]" />
            )}
          </button>
        )
      })}
    </div>
  )
}
