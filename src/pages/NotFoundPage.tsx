import { ArrowLeft, Compass } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { PageContainer } from '../components/ui/PageContainer'
import { PageHeader } from '../components/ui/PageHeader'
import { SectionCard } from '../components/ui/SectionCard'
import { StatusBadge } from '../components/ui/StatusBadge'

export function NotFoundPage() {
  const { pathname } = useLocation()

  return (
    <PageContainer>
      <PageHeader
        title="Route Not Found"
        description="The requested workspace path does not match any registered Milestone 1 module."
        actions={<StatusBadge tone="slate">404</StatusBadge>}
      />

      <SectionCard
        title="Unmatched Frontend Workspace Path"
        subtitle="Check the navigation sidebar or return to the Research Overview Dashboard"
      >
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-navy-900">
              <Compass className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-medium text-navy-900">
                No module is registered at{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
                  {pathname}
                </code>
              </p>
              <p className="mt-0.5 text-xs text-slate-500">
                Use the sidebar navigation or return to the Research Overview Dashboard.
              </p>
            </div>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Return to Dashboard
          </Link>
        </div>
      </SectionCard>
    </PageContainer>
  )
}
