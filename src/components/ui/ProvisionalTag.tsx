import { HelpCircle } from 'lucide-react'
import type { OpenDecisionRef } from '../../types/domain'

interface ProvisionalTagProps {
  readonly openDecisionRef: OpenDecisionRef
  readonly label?: string
  readonly note?: string
}

export function ProvisionalTag({
  openDecisionRef,
  label = 'Provisional Label',
  note,
}: ProvisionalTagProps) {
  const resolvedNote = note ?? `Unresolved PRD Open Decision (${openDecisionRef})`

  return (
    <span
      title={resolvedNote}
      className="inline-flex items-center gap-1 rounded-md border border-amber-200/90 bg-amber-50/80 px-2 py-0.5 text-[11px] font-medium text-amber-900"
    >
      <HelpCircle className="h-3 w-3 shrink-0 text-amber-700" aria-hidden="true" />
      <span>
        {label} ({openDecisionRef})
      </span>
      {note ? <span className="sr-only">: {note}</span> : null}
    </span>
  )
}
