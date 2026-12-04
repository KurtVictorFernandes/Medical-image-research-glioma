import { AlertTriangle } from 'lucide-react'

export function DisclaimerBanner() {
  return (
    <div
      role="note"
      aria-label="Research prototype and illustrative demonstration data disclaimer"
      className="border-b border-amber-200/80 bg-amber-50/75 px-4 py-2 text-xs text-amber-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-7xl items-start gap-2.5 sm:items-center">
        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-amber-100 text-amber-700 sm:mt-0">
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <p className="min-w-0 flex-1 leading-relaxed text-amber-950/90">
          <span className="font-semibold text-amber-950">
            Research Prototype — Illustrative Data Only:
          </span>{' '}
          All case records (
          <code className="rounded bg-amber-100/90 px-1 py-0.5 font-mono text-[11px] font-medium text-amber-950">
            GLI-DEMO-*
          </code>
          ), pipeline statuses, and provisional research labels shown in this frontend milestone are
          fictional, de-identified demonstration fixtures. Not clinically validated and not for
          diagnostic or treatment use.
        </p>
        <span className="hidden shrink-0 rounded border border-amber-300/70 bg-white/70 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-amber-900 uppercase md:inline-flex">
          GMA-PRD-001
        </span>
      </div>
    </div>
  )
}
