import { cn } from '@/lib/utils'

export interface TagProps {
  children: React.ReactNode
  variant?: 'default' | 'success' | 'info' | 'warning' | 'danger'
  className?: string
}

const VARIANT_STYLES: Record<NonNullable<TagProps['variant']>, string> = {
  default: 'bg-[var(--color-fill-secondary)] text-[var(--color-text-tertiary)] border-transparent',
  success: 'bg-[var(--color-success-light)] text-[var(--color-success-active)] border-[var(--color-success-border)]',
  info:    'bg-[var(--color-info-light)] text-[var(--color-info)] border-[var(--color-info-border)]',
  warning: 'bg-[var(--color-warning-light)] text-[var(--color-warning-active)] border-[var(--color-warning-border)]',
  danger:  'bg-[var(--color-danger-light)] text-[var(--color-danger-active)] border-[var(--color-danger-border)]',
}

export function Tag({ children, variant = 'default', className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center border text-xs font-medium leading-none',
        'min-w-[22px] h-[22px] px-1.5 rounded-[var(--radius-sm)]',
        VARIANT_STYLES[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
