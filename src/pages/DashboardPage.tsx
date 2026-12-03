import {
  Activity,
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Database,
  FileCheck2,
  Layers,
  Microscope,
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
              to="/comparison"
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-600"
            >
              Research comparison
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </>
        }
      />

      {/* 1. Illustrative Summary Cards */}
      <section aria-label="Illustrative summary cards" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const accentBorder =
            card.tone === 'navy'
              ? 'border-t-navy-900'
              : card.tone === 'blue'
                ? 'border-t-clinical-600'
                : card.tone === 'amber'
                  ? 'border-t-amber-500'
                  : 'border-t-slate-400'

          return (
            <div
              key={card.id}
              className={`rounded-xl border border-slate-200 border-t-4 ${accentBorder} bg-white p-5 shadow-xs`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                  {card.label}
                </p>
                <StatusBadge tone={card.tone}>{card.badgeText}</StatusBadge>
              </div>
              <p className="mt-3 text-2xl font-bold tracking-tight text-navy-900">{card.value}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{card.subtitle}</p>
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
              <p className="text-sm leading-relaxed text-slate-600">{pipeline.summary}</p>

              <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/70 p-3.5">
                <p className="text-[11px] font-semibold tracking-wider text-navy-900 uppercase">
                  Confirmed Platform Metadata
                </p>
                <dl className="mt-2.5 space-y-2">
                  {pipeline.confirmedDetails.map((detail) => (
                    <div
                      key={detail.label}
                      className="flex flex-col justify-between gap-1 border-b border-slate-200/70 pb-1.5 last:border-b-0 last:pb-0 sm:flex-row sm:items-center"
                    >
                      <dt className="text-xs font-medium text-slate-500">{detail.label}</dt>
                      <dd className="text-xs font-semibold text-navy-900">{detail.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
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
          headerAction={
            <Link
              to="/cases"
              className="inline-flex items-center gap-1 text-xs font-semibold text-clinical-600 hover:text-clinical-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clinical-600"
            >
              View cases
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        >
          <div className="space-y-3">
            {recentCases.map((researchCase) => {
              const jobConfig = JOB_STATUS_CONFIG[researchCase.latestJobStatus]
              const linkedStudy = MOCK_STUDIES.find((s) => s.caseId === researchCase.caseId)
              const linkedAnalysis = MOCK_ANALYSES.find((a) => a.caseId === researchCase.caseId)
              const gradeField = linkedAnalysis?.provisionalGradePrediction
              const subregionField = linkedAnalysis?.provisionalSubregions

              return (
                <article
                  key={researchCase.caseId}
                  className="rounded-lg border border-slate-200 bg-slate-50/50 p-4 transition hover:border-slate-300"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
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
                      <p className="mt-1 text-xs text-slate-600">{researchCase.researchNote}</p>
                    </div>
                    <div className="text-right text-[11px] text-slate-500">
                      <p className="font-medium text-slate-700">{researchCase.cohortTag}</p>
                      <p>{formatUtcDate(researchCase.createdAt)}</p>
                    </div>
                  </div>

                  {/* Confirmed vs. Provisional Metadata Breakdown */}
                  <div className="mt-3 grid gap-2 border-t border-slate-200/80 pt-3 sm:grid-cols-2">
                    <div className="rounded-md bg-white px-3 py-2 ring-1 ring-slate-200/80">
                      <p className="flex items-center gap-1.5 text-[11px] font-semibold text-navy-900">
                        <FileCheck2 className="h-3.5 w-3.5 text-clinical-600" aria-hidden="true" />
                        Confirmed Case Metadata
                      </p>
                      <p className="mt-1 text-xs text-slate-600">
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

                    <div className="rounded-md bg-amber-50/50 px-3 py-2 ring-1 ring-amber-200/80">
                      <div className="flex flex-wrap items-center justify-between gap-1">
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
                        <div className="mt-1 space-y-1 text-xs text-amber-950/90">
                          <p>{gradeField.value}</p>
                          {subregionField ? (
                            <p className="text-[11px] text-amber-900">
                              Subregions: {subregionField.value.join(', ')}
                            </p>
                          ) : null}
                        </div>
                      ) : linkedStudy ? (
                        <p className="mt-1 text-xs text-amber-950/90">
                          Sequences: {linkedStudy.provisionalSequences.value.slice(0, 2).join(', ')}
                        </p>
                      ) : (
                        <p className="mt-1 text-xs text-amber-950/90">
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
          headerAction={<Activity className="h-4 w-4 text-clinical-600" aria-hidden="true" />}
        >
          <ol className="space-y-3">
            {recentActivity.map((entry) => {
              const statusConfig = JOB_STATUS_CONFIG[entry.status]
              return (
                <li
                  key={entry.activityId}
                  className="rounded-lg border border-slate-200 bg-white p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-navy-900">
                        {entry.analysisId}
                      </span>
                      <span className="text-xs text-slate-400">/</span>
                      <span className="font-mono text-xs text-slate-600">{entry.caseId}</span>
                    </div>
                    <StatusBadge tone={statusConfig.tone}>{statusConfig.label}</StatusBadge>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">{entry.summary}</p>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 text-[11px] text-slate-500">
                    <span>
                      Processed:{' '}
                      <strong className="font-medium text-slate-700">
                        {entry.actualModalities.join(', ')}
                      </strong>
                    </span>
                    <span className="font-mono">{entry.modelVersion}</span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {formatUtcDate(entry.timestamp)} · Illustrative event
                  </p>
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
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {openDecisions.map((item) => (
              <div
                key={item.ref}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/60 p-3.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900">
                      <Microscope className="h-3.5 w-3.5 text-clinical-600" aria-hidden="true" />
                      {item.topic}
                    </span>
                    <ProvisionalTag
                      openDecisionRef={item.ref}
                      label="Open"
                      note={item.statusNote}
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-600">
                    <span className="font-medium text-slate-700">Provisional Demo Value:</span>{' '}
                    {item.provisionalExample}
                  </p>
                </div>
                <p className="mt-2.5 flex items-center gap-1.5 border-t border-slate-200/70 pt-2 text-[11px] text-slate-500">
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
