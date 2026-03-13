'use client'

import { cn } from '@/lib/utils'

export interface PaginationProps {
  current: number
  total: number
  pageSize?: number
  onChange: (page: number) => void
  showSizeChanger?: boolean
  className?: string
}

export function Pagination({
  current,
  total,
  pageSize = 20,
  onChange,
  showSizeChanger = true,
  className,
}: PaginationProps) {
  const totalPages = Math.ceil(total / pageSize)

  const pages: number[] = []
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i)
  }

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <button
        onClick={() => onChange(Math.max(1, current - 1))}
        disabled={current === 1}
        className={cn(
          'flex items-center justify-center w-8 h-8 rounded text-sm transition-colors',
          'border border-[var(--color-border)] text-[var(--color-text-secondary)]',
          'hover:bg-[var(--color-fill-secondary)] disabled:opacity-30 disabled:cursor-not-allowed',
        )}
        aria-label="Previous page"
      >
        ‹
      </button>

      {pages.map(n => (
        <button
          key={n}
          onClick={() => onChange(n)}
          className={cn(
            'flex items-center justify-center w-8 h-8 rounded text-sm font-medium transition-colors',
            n === current
              ? 'border border-[var(--color-primary)] text-[var(--color-primary)]'
              : 'border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:bg-[var(--color-fill-secondary)]',
          )}
        >
          {n}
        </button>
      ))}

      <button
        onClick={() => onChange(Math.min(totalPages, current + 1))}
        disabled={current === totalPages}
        className={cn(
          'flex items-center justify-center w-8 h-8 rounded text-sm transition-colors',
          'border border-[var(--color-border)] text-[var(--color-text-secondary)]',
          'hover:bg-[var(--color-fill-secondary)] disabled:opacity-30 disabled:cursor-not-allowed',
        )}
        aria-label="Next page"
      >
        ›
      </button>

      {showSizeChanger && (
        <div
          className={cn(
            'ml-1 flex items-center gap-1 h-8 px-3 rounded text-sm cursor-pointer transition-colors',
            'border border-[var(--color-border)] text-[var(--color-text-secondary)]',
            'hover:bg-[var(--color-fill-secondary)]',
          )}
        >
          {pageSize} / page
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden>
            <path d="M2.5 4L5 6.5 7.5 4H2.5z"/>
          </svg>
        </div>
      )}
    </div>
  )
}
