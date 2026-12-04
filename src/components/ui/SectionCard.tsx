import type { ReactNode } from 'react'

interface SectionCardProps {
  readonly title?: string
  readonly subtitle?: string
  readonly headerAction?: ReactNode
  readonly children: ReactNode
  readonly className?: string
  readonly bodyClassName?: string
}

export function SectionCard({
  title,
  subtitle,
  headerAction,
  children,
  className = '',
  bodyClassName = '',
}: SectionCardProps) {
  return (
    <section
      className={`rounded-xl border border-slate-200/90 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] ${className}`.trim()}
    >
      {title || subtitle || headerAction ? (
        <header className="flex flex-col gap-2 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            {title ? (
              <h2 className="text-[15px] font-semibold tracking-tight text-navy-900">{title}</h2>
            ) : null}
            {subtitle ? (
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{subtitle}</p>
            ) : null}
          </div>
          {headerAction ? <div className="shrink-0">{headerAction}</div> : null}
        </header>
      ) : null}
      <div className={`p-5 ${bodyClassName}`.trim()}>{children}</div>
    </section>
  )
}
