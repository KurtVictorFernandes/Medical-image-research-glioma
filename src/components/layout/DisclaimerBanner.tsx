import { AlertTriangle } from 'lucide-react'

export function DisclaimerBanner() {
  return (
    <div
      role="note"
      aria-label="Research prototype and illustrative demonstration data disclaimer"
      className="border-b border-amber-200 bg-amber-50/90 px-4 py-2.5 text-xs text-amber-950 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-7xl items-start gap-2.5 sm:items-center">
        <AlertTriangle
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 sm:mt-0"
          aria-hidden="true"
        />
        <p className="leading-relaxed">
          <span className="font-semibold">Research Prototype — Illustrative Data Only:</span>{' '}
          All case records (<code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[11px]">GLI-DEMO-*</code>),
          pipeline statuses, and provisional research labels shown in this frontend milestone are
          fictional, de-identified demonstration fixtures. Not clinically validated and not for
          diagnostic or treatment use.
        </p>
      </div>
    </div>
  )
}
