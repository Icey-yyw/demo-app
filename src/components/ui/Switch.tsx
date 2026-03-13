'use client'

import { cn } from '@/lib/utils'

export interface SwitchProps {
  checked?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  size?: 'default' | 'small'
  className?: string
}

export function Switch({
  checked = false,
  onChange,
  disabled = false,
  size = 'default',
  className,
}: SwitchProps) {
  const isSmall = size === 'small'

  return (
    <button
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cn(
        'relative inline-flex flex-shrink-0 rounded-full transition-colors duration-200',
        'focus-visible:outline-2 focus-visible:outline-[var(--color-primary)] focus-visible:outline-offset-2',
        isSmall ? 'w-7 h-4' : 'w-11 h-6',
        checked ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-border)]',
        disabled && 'opacity-40 cursor-not-allowed',
        !disabled && 'cursor-pointer',
        className,
      )}
    >
      <span
        className={cn(
          'absolute top-0.5 rounded-full bg-white shadow-sm transition-transform duration-200',
          isSmall ? 'w-3 h-3' : 'w-5 h-5',
          checked
            ? isSmall ? 'translate-x-3.5' : 'translate-x-5'
            : 'translate-x-0.5',
        )}
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}
      />
    </button>
  )
}
