'use client'

import { cn } from '@/lib/utils'

export interface SegmentedOption {
  label: string
  value: string
  icon?: React.ReactNode
}

export interface SegmentedProps {
  options: SegmentedOption[]
  value: string
  onChange: (value: string) => void
  className?: string
}

export function Segmented({ options, value, onChange, className }: SegmentedProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 p-[3px] rounded-lg',
        'bg-[var(--color-fill-secondary)] border border-[var(--color-border-light)]',
        className,
      )}
    >
      {options.map(opt => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-all',
              active
                ? 'bg-[var(--color-primary)] text-white font-medium'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
            )}
          >
            {opt.icon}
            {opt.label}
          </button>
        )
      })}
    </div>
  )
}
