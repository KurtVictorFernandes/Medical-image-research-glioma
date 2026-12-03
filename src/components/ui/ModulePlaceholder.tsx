import type { LucideIcon } from 'lucide-react'
import { ArrowLeft, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageContainer } from './PageContainer'
import { PageHeader } from './PageHeader'
import { SectionCard } from './SectionCard'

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
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <SectionCard
          title="Planned Module Scope"
          subtitle={`Aligned with ${prdSectionRef}`}
          className="lg:col-span-2"
          headerAction={
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-clinical-50 text-clinical-600">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
          }
        >
          <p className="text-sm leading-relaxed text-slate-600">
            This workspace is planned. The capabilities below describe its intended scope.
          </p>
          <ul className="mt-4 space-y-2.5">
            {plannedCapabilities.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-clinical-600"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-slate-100 pt-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-navy-900 transition hover:border-clinical-600/40 hover:bg-clinical-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-600"
            >
              <ArrowLeft className="h-4 w-4 text-clinical-600" aria-hidden="true" />
              Return to Research Dashboard
            </Link>
          </div>
        </SectionCard>

        <SectionCard
          title="Current scope"
          subtitle="Not included in this demonstration"
          headerAction={<Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />}
        >
          <ul className="space-y-2.5">
            {milestoneExclusions.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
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
