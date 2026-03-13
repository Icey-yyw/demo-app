/**
 * Merge class names conditionally.
 * Usage: cn('base-class', condition && 'conditional-class', { 'object-class': bool })
 */
type ClassValue = string | undefined | null | false | string[] | Record<string, boolean>

export function cn(...classes: ClassValue[]): string {
  return classes
    .flatMap((c) => {
      if (!c) return []
      if (typeof c === 'string') return [c]
      if (Array.isArray(c)) return c.filter(Boolean)
      return Object.entries(c)
        .filter(([, v]) => v)
        .map(([k]) => k)
    })
    .join(' ')
}
