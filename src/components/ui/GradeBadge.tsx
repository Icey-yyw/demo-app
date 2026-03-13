export type Grade = 'A' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D' | 'D-'

// Exact Figma color values for each grade tier
const GRADE_COLORS: Record<Grade, { bg: string; border: string; text: string }> = {
  'A':  { bg: '#f6ffed', border: '#b7eb8f', text: '#389e0d' },
  'B+': { bg: '#e6f4ff', border: '#91caff', text: '#1677ff' },
  'B':  { bg: '#e6f4ff', border: '#91caff', text: '#1677ff' },
  'B-': { bg: '#e6f4ff', border: '#91caff', text: '#1677ff' },
  'C+': { bg: '#fff8e6', border: '#ffd480', text: '#f38d05' },
  'C':  { bg: '#fff8e6', border: '#ffd480', text: '#f38d05' },
  'C-': { bg: '#fff8e6', border: '#ffd480', text: '#f38d05' },
  'D':  { bg: '#fff1f0', border: '#ffa39e', text: '#cf1322' },
  'D-': { bg: '#fff1f0', border: '#ffa39e', text: '#cf1322' },
}

export interface GradeBadgeProps {
  grade: Grade
}

export function GradeBadge({ grade }: GradeBadgeProps) {
  const { bg, border, text } = GRADE_COLORS[grade]
  return (
    <span
      className="inline-flex items-center justify-center px-2 py-0.5 text-xs font-medium rounded-md border"
      style={{ background: bg, borderColor: border, color: text, lineHeight: '20px' }}
    >
      {grade}
    </span>
  )
}
