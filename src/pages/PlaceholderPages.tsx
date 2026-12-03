import {
  FilePlus2,
  FolderKanban,
  GitCompareArrows,
  ScanSearch,
  Settings,
  ShieldCheck,
} from 'lucide-react'
import { ModulePlaceholder } from '../components/ui/ModulePlaceholder'

export function NewAnalysisPage() {
  return (
    <ModulePlaceholder
      title="New Analysis Workflow"
      description="Planned intake workflow for selecting or creating a de-identified case, choosing MRI-only or gated MRI + FMISO PET mode, and submitting imaging for validation."
      icon={FilePlus2}
      prdSectionRef="PRD Section 06, 07.1 & 08 (IMG-01–IMG-05)"
      plannedCapabilities={[
        'De-identified case selection or creation (GLI-DEMO-* / project IDs without direct patient identifiers).',
        'Explicit modality mode selection distinguishing MRI-only from gated MRI + FMISO PET.',
        'Pre-inference validation reporting for candidate MRI sequences (OD-03) and file formats (OD-04).',
        'Asynchronous job submission tracking (uploaded, validating, queued, processing, completed, failed).',
      ]}
      milestoneExclusions={[
        'No MRI or PET file upload dropzone or local/cloud storage in Milestone 1.',
        'No DICOM/NIfTI parsing, spatial registration, or preprocessing pipeline.',
        'No backend job queue or AI/ML inference execution.',
      ]}
    />
  )
}

export function CasesPage() {
  return (
    <ModulePlaceholder
      title="Cases & Analysis History"
      description="Planned repository for browsing de-identified research cases, filtering by modality mode or status, and reopening retained analysis records."
      icon={FolderKanban}
      prdSectionRef="PRD Section 06, 07.2 & 08 (CASE-01–CASE-03, HIST-01–HIST-02)"
      plannedCapabilities={[
        'Searchable and filterable table of de-identified cases (case ID, date, modality mode, job status).',
        'Chronological listing of linked imaging studies and completed or failed analysis records.',
        'Direct navigation from retained completed analyses to the Results workspace without rerunning inference.',
      ]}
      milestoneExclusions={[
        'No interactive case creation forms or localStorage/database mutations in Milestone 1.',
        'No backend persistence or retention deletion workflows.',
        'Summary case fixtures are currently surfaced read-only on the Dashboard.',
      ]}
    />
  )
}

export function ResultsPage() {
  return (
    <ModulePlaceholder
      title="Analysis Results & 2D Viewer"
      description="Planned workspace pairing a dominant 2D medical slice viewer with structured hierarchical detection, provisional grading, segmentation overlays, and report export."
      icon={ScanSearch}
      prdSectionRef="PRD Section 06.2, 08 (RES-01–RES-05, AI-02–AI-09, REP-01)"
      plannedCapabilities={[
        '2D axial slice navigation with segmentation mask visibility toggle and adjustable overlay opacity.',
        'Hierarchical glioma presence output followed conditionally by provisional grade label (OD-01) and uncertainty/OOD/adversarial signals.',
        'Explicit modality provenance confirming whether MRI-only or MRI + FMISO PET inputs were processed.',
        'Downloadable non-diagnostic PDF summary report generation.',
      ]}
      milestoneExclusions={[
        'No 2D slice viewer, canvas rendering, or segmentation overlay controls in Milestone 1.',
        'No real AI predictions, uncertainty computation, or PDF generation.',
        'No PET-MRI visual fusion rendering.',
      ]}
    />
  )
}

export function ComparisonPage() {
  return (
    <ModulePlaceholder
      title="Research Comparison Workspace"
      description="Planned side-by-side evaluation workspace comparing MRI-only baseline experiments against MRI + FMISO PET fusion experiments on compatible cohorts."
      icon={GitCompareArrows}
      prdSectionRef="PRD Section 07.3, 08 (RESEARCH-01–RESEARCH-04) & 09.6–09.7"
      plannedCapabilities={[
        'Experiment registry metadata display (experiment ID, dataset version, patient-level split, model version, evaluation date).',
        'Cohort comparability checks flagging gated or unavailable MRI + FMISO PET fusion results (OD-05).',
        'Side-by-side illustrative classification and subregion segmentation metrics and confusion matrices.',
        'Provenance-preserving research comparison export.',
      ]}
      milestoneExclusions={[
        'No Recharts metric visualizations or comparison tables in Milestone 1.',
        'No fabricated MRI + FMISO PET performance gains or clinical accuracy claims.',
        'Paired FMISO PET evaluation remains explicitly gated on dataset availability (OD-05).',
      ]}
    />
  )
}

export function SettingsPage() {
  return (
    <ModulePlaceholder
      title="Research & Viewer Preferences"
      description="Planned workspace preferences for default 2D viewer overlay settings, report formatting options, and model/platform information."
      icon={Settings}
      prdSectionRef="PRD Section 06 & 08 (SET-01–SET-02)"
      plannedCapabilities={[
        'User interface and default 2D viewer preferences (default overlay visibility and opacity).',
        'Report disclaimer and research export preference controls.',
        'Read-only display of active model version references and retention policy guidance.',
      ]}
      milestoneExclusions={[
        'No authenticated user profile or persisted settings storage in Milestone 1.',
        'Preferences cannot alter model inference behaviour.',
      ]}
    />
  )
}

export function AdminPage() {
  return (
    <ModulePlaceholder
      title="Platform Administration"
      description="Planned administrative workspace for managing user roles, audit event logs, and storage/job oversight."
      icon={ShieldCheck}
      prdSectionRef="PRD Section 05, 06, 08 (ADMIN-01–ADMIN-02) & 12"
      plannedCapabilities={[
        'Role-based access management across Doctor, Researcher, and Administrator personas (OD-10).',
        'Audit event review free of image payloads or direct patient identifiers.',
        'Storage capacity and retention-policy oversight (OD-09).',
      ]}
      milestoneExclusions={[
        'No authentication, RBAC enforcement, or user account management in Milestone 1.',
        'No backend audit log or storage service integration.',
      ]}
    />
  )
}
