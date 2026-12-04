import {
  Activity,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Database,
  FileCheck2,
  FolderKanban,
  GitCompareArrows,
  Layers,
  Microscope,
  ScanSearch,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageContainer } from '../components/ui/PageContainer'
import { PageHeader } from '../components/ui/PageHeader'
import { ProvisionalTag } from '../components/ui/ProvisionalTag'
import { SectionCard } from '../components/ui/SectionCard'
import type { BadgeTone } from '../components/ui/StatusBadge'
import { StatusBadge } from '../components/ui/StatusBadge'
import {
  DASHBOARD_OVERVIEW,
  MOCK_ANALYSES,
  MOCK_STUDIES,
  OPEN_DECISION_NOTICES,
} from '../data/mockResearchData'
import type { AnalysisJobStatus, ModalityAvailability } from '../types/domain'

const JOB_STATUS_CONFIG: Record<
  AnalysisJobStatus,
  { readonly label: string; readonly tone: BadgeTone }
> = {
  uploaded: { label: 'Uploaded', tone: 'slate' },
  validating: { label: 'Validating', tone: 'blue' },
  queued: { label: 'Queued (Gated)', tone: 'amber' },
  processing: { label: 'Processing', tone: 'blue' },
  completed: { label: 'Completed (Demo)', tone: 'emerald' },
  failed: { label: 'Failed (Demo)', tone: 'rose' },
}

const AVAILABILITY_CONFIG: Record<
  ModalityAvailability,
  { readonly label: string; readonly tone: BadgeTone }
> = {
  available: { label: 'Baseline Active (Demo)', tone: 'emerald' },
  'pending-paired-data': { label: 'Pending Paired Data', tone: 'amber' },
  planned: { label: 'Planned', tone: 'slate' },
}

const SUMMARY_ICON_MAP = {
  'demo-cases': FolderKanban,
  'mri-baseline-runs': ScanSearch,
  'pet-fusion-status': GitCompareArrows,
  'open-decisions': AlertCircle,
} as const

function formatUtcDate(isoString: string): string {
  return isoString.slice(0, 16).replace('T', ' ') + ' UTC'
}

export function DashboardPage() {
  const { summaryCards, modalityPipelines, recentCases, recentActivity, openDecisions } =
    DASHBOARD_OVERVIEW

  return (
    <PageContainer>
      <PageHeader
        title="Research Platform Overview"
        description="Operational summary of fictional de-identified demonstration cases, active MRI-only baseline scaffolding, and gated MRI + FMISO PET multimodal research status."
        actions={
          <>
            <Link
              to="/cases"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 transition hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-600"
            >
              Cases &amp; history
            </Link>
            <Link
              to="/comparison"
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-600"
            >
              Research comparison
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </>
        }
      />

      {/* 1. Illustrative Summary Cards */}
      <section
        aria-label="Illustrative summary cards"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {summaryCards.map((card) => {
          const Icon =
            SUMMARY_ICON_MAP[card.id as keyof typeof SUMMARY_ICON_MAP] ?? FolderKanban
          const iconTone =
            card.tone === 'navy'
              ? 'bg-navy-900/8 text-navy-900 border-navy-900/10'
              : card.tone === 'blue'
                ? 'bg-blue-50 text-clinical-600 border-blue-200/80'
                : card.tone === 'amber'
                  ? 'bg-amber-50 text-amber-700 border-amber-200/80'
                  : 'bg-slate-100 text-slate-600 border-slate-200'

          return (
            <div
              key={card.id}
              className="flex h-full flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] transition hover:border-slate-300/90"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                    {card.label}
                  </p>
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${iconTone}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 text-2xl font-semibold tracking-tight text-navy-900 tabular-nums">
                  {card.value}
                </p>
              </div>
              <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-3">
                <p className="text-xs leading-relaxed text-slate-600">{card.subtitle}</p>
                <div>
                  <StatusBadge tone={card.tone}>{card.badgeText}</StatusBadge>
                </div>
              </div>
            </div>
          )
        })}
      </section>

      {/* 2. MRI-Only Baseline vs. MRI + FMISO PET Pending Paired-Data Status */}
      <section aria-label="Modality pipeline status" className="mt-6 grid gap-6 lg:grid-cols-2">
        {modalityPipelines.map((pipeline) => {
          const availability = AVAILABILITY_CONFIG[pipeline.availabilityStatus]
          const isBaseline = pipeline.modalityMode === 'mri-only'

          return (
            <SectionCard
              key={pipeline.id}
              title={pipeline.title}
              subtitle={pipeline.headline}
              className="flex flex-col"
              bodyClassName="flex flex-1 flex-col justify-between"
              headerAction={
                <StatusBadge tone={availability.tone}>
                  {isBaseline ? (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {availability.label}
                </StatusBadge>
              }
            >
              <div>
                <p className="text-sm leading-relaxed text-slate-600">{pipeline.summary}</p>

                <div className="mt-4 rounded-lg border border-slate-200/80 bg-slate-50/75 p-3.5">
                  <p className="text-[10px] font-semibold tracking-widest text-slate-500 uppercase">
                    Confirmed Platform Metadata
                  </p>
                  <dl className="mt-2.5 divide-y divide-slate-200/70">
                    {pipeline.confirmedDetails.map((detail) => (
                      <div
                        key={detail.label}
                        className="flex flex-col justify-between gap-1 py-2 first:pt-0 last:pb-0 sm:flex-row sm:items-center"
                      >
                        <dt className="text-xs font-medium text-slate-500">{detail.label}</dt>
                        <dd className="text-xs font-semibold text-navy-900">{detail.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3.5">
                <span className="text-xs font-medium text-slate-500">
                  {isBaseline ? 'Provisional schema dependencies:' : 'Gated by open decision:'}
                </span>
                {pipeline.openDecisionBlockers.map((ref) => {
                  const decisionNotice = OPEN_DECISION_NOTICES.find((item) => item.ref === ref)
                  return (
                    <ProvisionalTag
                      key={ref}
                      openDecisionRef={ref}
                      label={isBaseline ? 'Provisional Spec' : 'Gated'}
                      note={decisionNotice?.statusNote}
                    />
                  )
                })}
              </div>
            </SectionCard>
          )
        })}
      </section>

      {/* 3. Recent Research Cases & Recent Activity */}
      <section className="mt-6 grid gap-6 xl:grid-cols-5">
        <SectionCard
          title="Recent De-Identified Research Cases"
          subtitle="Confirmed case identifiers separated from provisional research labels"
          className="xl:col-span-3"
          bodyClassName="p-0"
          headerAction={
            <Link
              to="/cases"
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-semibold text-clinical-600 transition hover:bg-clinical-50 hover:text-clinical-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-600"
            >
              View cases
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        >
          <div className="divide-y divide-slate-100">
            {recentCases.map((researchCase) => {
              const jobConfig = JOB_STATUS_CONFIG[researchCase.latestJobStatus]
              const linkedStudy = MOCK_STUDIES.find((s) => s.caseId === researchCase.caseId)
              const linkedAnalysis = MOCK_ANALYSES.find((a) => a.caseId === researchCase.caseId)
              const gradeField = linkedAnalysis?.provisionalGradePrediction
              const subregionField = linkedAnalysis?.provisionalSubregions

              return (
                <article
                  key={researchCase.caseId}
                  className="p-5 transition-colors hover:bg-slate-50/60"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-semibold text-navy-900">
                          {researchCase.caseId}
                        </span>
                        <StatusBadge
                          tone={researchCase.latestModalityMode === 'mri-only' ? 'blue' : 'amber'}
                        >
                          {researchCase.latestModalityMode === 'mri-only'
                            ? 'MRI-Only'
                            : 'MRI + FMISO PET (Pending)'}
                        </StatusBadge>
                        <StatusBadge tone={jobConfig.tone}>{jobConfig.label}</StatusBadge>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {researchCase.researchNote}
                      </p>
                    </div>
                    <div className="text-left text-[11px] text-slate-500 sm:text-right">
                      <p className="font-medium text-slate-700">{researchCase.cohortTag}</p>
                      <p className="mt-0.5 font-mono tabular-nums">
                        {formatUtcDate(researchCase.createdAt)}
                      </p>
                    </div>
                  </div>

                  {/* Confirmed vs. Provisional Metadata Breakdown */}
                  <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
                      <p className="flex items-center gap-1.5 text-[11px] font-semibold text-navy-900">
                        <FileCheck2 className="h-3.5 w-3.5 text-clinical-600" aria-hidden="true" />
                        Confirmed Case Metadata
                      </p>
                      <p className="mt-1.5 text-xs text-slate-600 tabular-nums">
                        Studies:{' '}
                        <span className="font-semibold text-slate-800">
                          {researchCase.studyCount}
                        </span>
                        {' · '}
                        Analyses:{' '}
                        <span className="font-semibold text-slate-800">
                          {researchCase.analysisCount}
                        </span>
                        {' · '}
                        Inputs:{' '}
                        <span className="font-semibold text-slate-800">
                          {linkedStudy ? linkedStudy.actualModalities.join(', ') : 'Unassigned'}
                        </span>
                      </p>
                    </div>

                    <div className="rounded-lg border border-amber-200/80 border-l-2 border-l-amber-500 bg-amber-50/40 px-3.5 py-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <p className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-950">
                          <Layers className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
                          Provisional Research Labels
                        </p>
                        {gradeField ? (
                          <div className="flex flex-wrap items-center gap-1">
                            <ProvisionalTag
                              openDecisionRef={gradeField.openDecisionRef}
                              label="Grade"
                              note={gradeField.note}
                            />
                            {subregionField ? (
                              <ProvisionalTag
                                openDecisionRef={subregionField.openDecisionRef}
                                label="Subregions"
                                note={subregionField.note}
                              />
                            ) : null}
                          </div>
                        ) : linkedStudy ? (
                          <ProvisionalTag
                            openDecisionRef={linkedStudy.provisionalSequences.openDecisionRef}
                            label="Sequences"
                            note={linkedStudy.provisionalSequences.note}
                          />
                        ) : null}
                      </div>

                      {gradeField ? (
                        <div className="mt-1.5 space-y-1 text-xs text-amber-950/90">
                          <p>{gradeField.value}</p>
                          {subregionField ? (
                            <p className="text-[11px] text-amber-900">
                              Subregions: {subregionField.value.join(', ')}
                            </p>
                          ) : null}
                        </div>
                      ) : linkedStudy ? (
                        <p className="mt-1.5 text-xs text-amber-950/90">
                          Sequences: {linkedStudy.provisionalSequences.value.slice(0, 2).join(', ')}
                        </p>
                      ) : (
                        <p className="mt-1.5 text-xs text-amber-950/90">
                          No provisional labels assigned
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </SectionCard>

        <SectionCard
          title="Recent Illustrative Activity"
          subtitle="Simulated job telemetry with explicit modality & model provenance"
          className="xl:col-span-2"
          headerAction={
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-blue-200/80 bg-clinical-50 text-clinical-600">
              <Activity className="h-4 w-4" aria-hidden="true" />
            </span>
          }
        >
          <ol className="relative space-y-4 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-slate-200">
            {recentActivity.map((entry) => {
              const statusConfig = JOB_STATUS_CONFIG[entry.status]
              const dotColor =
                entry.status === 'completed'
                  ? 'bg-emerald-500 ring-emerald-100'
                  : entry.status === 'failed'
                    ? 'bg-rose-500 ring-rose-100'
                    : entry.status === 'queued'
                      ? 'bg-amber-500 ring-amber-100'
                      : 'bg-clinical-600 ring-blue-100'

              return (
                <li key={entry.activityId} className="relative pl-6">
                  <span
                    className={`absolute top-2 left-0.5 h-3 w-3 rounded-full ring-4 ${dotColor}`}
                    aria-hidden="true"
                  />
                  <div className="rounded-lg border border-slate-200/90 bg-slate-50/50 p-3.5 transition hover:border-slate-300/90 hover:bg-white">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-xs font-semibold text-navy-900">
                          {entry.analysisId}
                        </span>
                        <span className="text-xs text-slate-400">/</span>
                        <span className="font-mono text-xs text-slate-600">{entry.caseId}</span>
                      </div>
                      <StatusBadge tone={statusConfig.tone}>{statusConfig.label}</StatusBadge>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700">{entry.summary}</p>
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2 text-[11px] text-slate-500">
                      <span>
                        Processed:{' '}
                        <strong className="font-semibold text-slate-700">
                          {entry.actualModalities.join(', ')}
                        </strong>
                      </span>
                      <span className="font-mono text-slate-600">{entry.modelVersion}</span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-slate-400 tabular-nums">
                      {formatUtcDate(entry.timestamp)} · Illustrative event
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </SectionCard>
      </section>

      {/* 4. Open Decisions Governance Distinction */}
      <section className="mt-6">
        <SectionCard
          title="Confirmed Metadata vs. Provisional Research Labels (PRD Open Decisions)"
          subtitle="Provisional candidate terms are displayed strictly for UI prototyping and are not established clinical or dataset standards"
          headerAction={
            <StatusBadge tone="amber">
              <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
              Pending Team &amp; Mentor Sign-Off
            </StatusBadge>
          }
        >
          <div className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {openDecisions.map((item) => (
              <div
                key={item.ref}
                className="flex flex-col justify-between rounded-lg border border-slate-200/90 bg-slate-50/60 p-4 transition hover:border-slate-300/90 hover:bg-white"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                      <Microscope className="h-3.5 w-3.5 shrink-0 text-clinical-600" aria-hidden="true" />
                      {item.topic}
                    </span>
                    <ProvisionalTag
                      openDecisionRef={item.ref}
                      label="Open"
                      note={item.statusNote}
                    />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-700">Provisional Demo Value:</span>{' '}
                    {item.provisionalExample}
                  </p>
                </div>
                <p className="mt-3 flex items-center gap-1.5 border-t border-slate-200/70 pt-2.5 text-[11px] text-slate-500">
                  <Database className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
                  {item.statusNote}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>
    </PageContainer>
  )
}
