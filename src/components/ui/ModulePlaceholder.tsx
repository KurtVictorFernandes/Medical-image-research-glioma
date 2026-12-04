import type { LucideIcon } from 'lucide-react'
import { ArrowLeft, BookOpen, CheckCircle2, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageContainer } from './PageContainer'
import { PageHeader } from './PageHeader'
import { SectionCard } from './SectionCard'
import { StatusBadge } from './StatusBadge'

interface ModulePlaceholderProps {
  readonly title: string
  readonly description: string
  readonly icon: LucideIcon
  readonly prdSectionRef: string
  readonly plannedCapabilities: readonly string[]
  readonly milestoneExclusions: readonly string[]
}

export function ModulePlaceholder({
  title,
  description,
  icon: Icon,
  prdSectionRef,
  plannedCapabilities,
  milestoneExclusions,
}: ModulePlaceholderProps) {
  return (
    <PageContainer>
      <PageHeader
        title={title}
        description={description}
        actions={
          <StatusBadge tone="slate">
            <BookOpen className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            {prdSectionRef}
          </StatusBadge>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <SectionCard
          title="Planned Module Scope"
          subtitle={`Specification reference: ${prdSectionRef}`}
          className="lg:col-span-2"
          headerAction={
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-blue-200/80 bg-clinical-50 text-clinical-600">
              <Icon className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
          }
        >
          <p className="text-sm leading-relaxed text-slate-600">
            This workspace is reserved in the frontend architecture. The capabilities below
            outline the intended user workflow and data contracts for upcoming milestones.
          </p>

          <ol className="mt-5 space-y-3">
            {plannedCapabilities.map((item, index) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-lg border border-slate-200/80 bg-slate-50/60 px-3.5 py-3 text-sm text-slate-700"
              >
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-navy-900 font-mono text-[11px] font-semibold text-white">
                  {index + 1}
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ol>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-600"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-clinical-600" aria-hidden="true" />
              Return to Research Dashboard
            </Link>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              Route &amp; navigation shell verified
            </span>
          </div>
        </SectionCard>

        <SectionCard
          title="Current Milestone Scope"
          subtitle="Explicitly excluded from Milestone 1"
          headerAction={
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500">
              <Lock className="h-4 w-4" aria-hidden="true" />
            </span>
          }
        >
          <ul className="space-y-3">
            {milestoneExclusions.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-lg border border-slate-200/70 bg-slate-50/50 p-3 text-xs leading-relaxed text-slate-600"
              >
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>
    </PageContainer>
  )
}
