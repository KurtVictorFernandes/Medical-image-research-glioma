export type OpenDecisionRef = 'OD-01' | 'OD-02' | 'OD-03' | 'OD-04' | 'OD-05'

export type LabelGovernance = 'provisional-open-decision'

/**
 * Wraps research labels whose final taxonomy or contract remains unresolved
 * in the PRD Open Decisions Register (OD-01 through OD-05) so UI layers never
 * present candidate terms as established clinical standards.
 */
export interface ProvisionalResearchField<T> {
  readonly value: T
  readonly labelGovernance: LabelGovernance
  readonly openDecisionRef: OpenDecisionRef
  readonly note: string
}

export type ModalityMode = 'mri-only' | 'mri-pet'

export type InputModality = 'MRI' | 'FMISO-PET'

export type ModalityAvailability = 'available' | 'pending-paired-data' | 'planned'

export type AnalysisJobStatus =
  | 'uploaded'
  | 'validating'
  | 'queued'
  | 'processing'
  | 'completed'
  | 'failed'

export type PresenceOutcome = 'glioma-detected' | 'no-glioma-detected' | 'inconclusive'

export type ExperimentComparability =
  | 'comparable'
  | 'gated-pending-paired-data'
  | 'non-comparable'

export interface ResearchCase {
  readonly caseId: string
  readonly cohortTag: string
  readonly createdAt: string
  readonly latestModalityMode: ModalityMode
  readonly availabilityStatus: ModalityAvailability
  readonly studyCount: number
  readonly analysisCount: number
  readonly latestJobStatus: AnalysisJobStatus
  readonly researchNote: string
}

export interface ImagingStudy {
  readonly studyId: string
  readonly caseId: string
  readonly acquiredAt: string
  readonly modalityMode: ModalityMode
  readonly actualModalities: readonly InputModality[]
  readonly availabilityStatus: ModalityAvailability
  readonly pairedDataNote?: string
  readonly provisionalSequences: ProvisionalResearchField<readonly string[]>
  readonly provisionalFileFormat: ProvisionalResearchField<string>
}

export interface IllustrativeAnalysis {
  readonly analysisId: string
  readonly caseId: string
  readonly studyId: string
  readonly submittedAt: string
  readonly completedAt?: string
  readonly modalityMode: ModalityMode
  readonly actualModalitiesProcessed: readonly InputModality[]
  readonly jobStatus: AnalysisJobStatus
  readonly modelVersion: string
  readonly experimentId: string
  readonly isIllustrative: true
  readonly disclaimerRef: string
  readonly presenceOutcome?: PresenceOutcome
  readonly provisionalGradePrediction?: ProvisionalResearchField<string>
  readonly provisionalSubregions?: ProvisionalResearchField<readonly string[]>
  readonly failureReason?: string
}

export interface ActivityEntry {
  readonly activityId: string
  readonly caseId: string
  readonly analysisId: string
  readonly timestamp: string
  readonly modalityMode: ModalityMode
  readonly actualModalities: readonly InputModality[]
  readonly status: AnalysisJobStatus
  readonly summary: string
  readonly modelVersion: string
  readonly isIllustrative: true
}

export interface ModalityPipelineStatus {
  readonly id: 'mri-only-baseline' | 'mri-pet-multimodal'
  readonly title: string
  readonly modalityMode: ModalityMode
  readonly availabilityStatus: ModalityAvailability
  readonly headline: string
  readonly summary: string
  readonly confirmedDetails: readonly { readonly label: string; readonly value: string }[]
  readonly openDecisionBlockers: readonly OpenDecisionRef[]
  readonly isIllustrative: true
}

export interface ExperimentRecord {
  readonly experimentId: string
  readonly title: string
  readonly task: string
  readonly modalityMode: ModalityMode
  readonly availabilityStatus: ModalityAvailability
  readonly datasetVersion: string
  readonly splitDefinition: string
  readonly modelVersion: string
  readonly evaluationDate?: string
  readonly comparabilityStatus: ExperimentComparability
  readonly comparabilityNote: string
  readonly provisionalTargetLabels?: ProvisionalResearchField<readonly string[]>
  readonly isIllustrative: true
}

export interface DashboardSummaryCard {
  readonly id: string
  readonly label: string
  readonly value: string
  readonly subtitle: string
  readonly tone: 'navy' | 'blue' | 'amber' | 'slate'
  readonly badgeText: string
  readonly isIllustrative: true
}

export interface OpenDecisionNotice {
  readonly ref: OpenDecisionRef
  readonly topic: string
  readonly provisionalExample: string
  readonly statusNote: string
}

export interface DashboardOverview {
  readonly summaryCards: readonly DashboardSummaryCard[]
  readonly modalityPipelines: readonly ModalityPipelineStatus[]
  readonly recentCases: readonly ResearchCase[]
  readonly recentActivity: readonly ActivityEntry[]
  readonly openDecisions: readonly OpenDecisionNotice[]
}
