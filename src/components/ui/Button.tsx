'use client'

import { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type ClassValue = string | undefined | null | false | string[] | Record<string, boolean>

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'default' | 'dashed' | 'text' | 'link'
  size?: 'large' | 'default' | 'small'
  shape?: 'default' | 'round'
  danger?: boolean
  ghost?: boolean
  loading?: boolean
  iconOnly?: boolean
}

export function Button({
  variant = 'default',
  size = 'default',
  shape = 'default',
  danger = false,
  ghost = false,
  loading = false,
  iconOnly = false,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <button
      disabled={isDisabled}
      className={cn(
        // Base
        'inline-flex items-center justify-center gap-1.5 font-normal cursor-pointer select-none',
        'transition-all duration-200 whitespace-nowrap',
        'border border-solid',

        // Size
        size === 'large'  && 'h-10 px-4 text-base rounded-[var(--radius-base)]',
        size === 'default' && 'h-8 px-3 text-sm rounded-[var(--radius-base)]',
        size === 'small'  && 'h-6 px-2 text-xs rounded-[var(--radius-sm)]',

        // Icon only adjustments
        iconOnly && size === 'large'   && 'w-10 px-0',
        iconOnly && size === 'default' && 'w-8 px-0',
        iconOnly && size === 'small'   && 'w-6 px-0',

        // Shape
        shape === 'round' && '!rounded-[var(--radius-full)]',

        // Variant: primary
        variant === 'primary' && !danger && !ghost && [
          'bg-[var(--color-primary)] text-white border-[var(--color-primary)]',
          'hover:bg-[var(--color-primary-hover)] hover:border-[var(--color-primary-hover)]',
          'active:bg-[var(--color-primary-active)] active:border-[var(--color-primary-active)]',
        ],

        // Variant: primary + danger
        variant === 'primary' && danger && !ghost && [
          'bg-[var(--color-danger)] text-white border-[var(--color-danger)]',
          'hover:opacity-80 active:opacity-90',
        ],

        // Variant: default
        variant === 'default' && !danger && !ghost && [
          'bg-white text-[var(--color-text-primary)] border-[var(--color-border)]',
          'hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]',
          'active:text-[var(--color-primary-active)] active:border-[var(--color-primary-active)]',
        ],

        // Variant: default + danger
        variant === 'default' && danger && !ghost && [
          'bg-white text-[var(--color-danger)] border-[var(--color-danger)]',
          'hover:opacity-80',
        ],

        // Variant: dashed
        variant === 'dashed' && !danger && [
          'bg-white text-[var(--color-text-primary)] border-[var(--color-border)] border-dashed',
          'hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]',
        ],

        // Variant: text
        variant === 'text' && [
          'bg-transparent border-transparent',
          danger ? 'text-[var(--color-danger)]' : 'text-[var(--color-text-primary)]',
          'hover:bg-[var(--color-fill-secondary)]',
        ],

        // Variant: link
        variant === 'link' && [
          'bg-transparent border-transparent',
          danger ? 'text-[var(--color-danger)]' : 'text-[var(--color-primary)]',
          'hover:opacity-70 h-auto px-0',
        ],

        // Ghost (transparent bg)
        ghost && variant === 'primary' && !danger && [
          'bg-transparent text-[var(--color-primary)] border-[var(--color-primary)]',
          'hover:opacity-70',
        ],
        ghost && variant === 'primary' && danger && [
          'bg-transparent text-[var(--color-danger)] border-[var(--color-danger)]',
          'hover:opacity-70',
        ],

        // Disabled
        isDisabled && '!cursor-not-allowed !opacity-40',

        className,
      )}
      {...props}
    >
      {loading && (
        <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
      )}
      {children}
    </button>
  )
}
