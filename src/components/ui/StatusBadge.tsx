import type { ReactNode } from 'react'

export type BadgeTone = 'navy' | 'blue' | 'emerald' | 'amber' | 'rose' | 'slate'

const TONE_CLASSES: Record<BadgeTone, string> = {
  navy: 'border-navy-900/15 bg-navy-900/5 text-navy-900',
  blue: 'border-blue-200 bg-blue-50 text-blue-800',
  emerald: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  amber: 'border-amber-200 bg-amber-50 text-amber-800',
  rose: 'border-rose-200 bg-rose-50 text-rose-800',
  slate: 'border-slate-200 bg-slate-100 text-slate-700',
}

interface StatusBadgeProps {
  readonly tone?: BadgeTone
  readonly children: ReactNode
  readonly className?: string
}

export function StatusBadge({
  tone = 'slate',
  children,
  className = '',
}: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${TONE_CLASSES[tone]} ${className}`.trim()}
    >
      {children}
    </span>
  )
}
