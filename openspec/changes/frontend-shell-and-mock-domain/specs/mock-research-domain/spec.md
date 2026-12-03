# Spec Delta

## Purpose

Defines typed frontend domain models and fictional, de-identified demonstration datasets for cases, imaging studies, illustrative analyses, and research experiments, distinguishing confirmed technical metadata from provisional research labels in accordance with PRD rules.

## ADDED Requirements

### Requirement: De-identified demonstration case records
The mock domain layer SHALL represent patient cases exclusively with fictional, de-identified case identifiers and research metadata, omitting direct patient identifiers such as names, addresses, phone numbers, or hospital registration numbers.

#### Scenario: Inspecting demonstration case records
- **WHEN** demonstration case records are loaded by the frontend
- **THEN** every case record contains a fictional de-identified identifier (such as `GLI-DEMO-001`), cohort tag, creation timestamp, and linked study/analysis counts without any direct patient-identifying fields

### Requirement: Modality-explicit imaging study records
The mock domain layer SHALL distinguish `mri-only` and `mri-pet` analysis modes on every imaging study record and explicitly record the actual modalities present.

#### Scenario: MRI-only study provenance
- **WHEN** a demonstration study contains only MRI inputs
- **THEN** its modality mode is recorded as `mri-only`, its actual modalities list excludes FMISO PET, and it is never labelled as multimodal

### Requirement: Planned and pending PET-MRI fusion status
The mock domain layer SHALL represent `MRI + FMISO PET` fusion studies, modality pipelines, and experiments as planned or pending paired dataset availability unless paired validated data is confirmed.

#### Scenario: Multimodal status representation
- **WHEN** the Dashboard or domain dataset queries MRI-only baseline versus MRI + FMISO PET pipeline status
- **THEN** the MRI-only baseline reports an active demonstration baseline state while MRI + FMISO PET explicitly reports `pending-paired-data` or `planned` with no fabricated clinical accuracy or validated fusion metrics

### Requirement: Illustrative analysis record and activity traceability
The mock domain layer SHALL model analysis records and recent activity entries with stable case and study references, job lifecycle status, model version provenance, hierarchical detection-then-grade fields, and an explicit illustrative-data marker.

#### Scenario: Analysis record non-diagnostic provenance
- **WHEN** a completed demonstration analysis record or activity entry is provided by the mock dataset
- **THEN** the record includes `isIllustrative: true`, a non-diagnostic disclaimer reference, job status, actual modalities processed, and a model version tag, and presents provisional grade output only when glioma presence is flagged

### Requirement: Experiment registry metadata completeness
The mock domain layer SHALL model research comparison experiments with experiment identifier, task, modality mode, dataset version, split definition, model version, evaluation date, and cohort comparability status.

#### Scenario: Comparing baseline and planned experiments
- **WHEN** demonstration experiment registry entries are queried for the MRI-only baseline and the planned MRI + FMISO PET arm
- **THEN** both records expose full provenance metadata and clearly mark whether the experiments are comparable or gated on pending paired data

### Requirement: Distinction between confirmed metadata and provisional research labels
The mock domain layer SHALL structurally separate confirmed clinical or technical metadata (case identifiers, modality mode, job status, timestamps, model/experiment IDs) from provisional research labels tied to unresolved PRD open decisions (`OD-01` grade taxonomy, `OD-02` tumour subregion labels, `OD-03` MRI sequences, `OD-04` canonical file format).

#### Scenario: Inspecting provisional research labels in domain records
- **WHEN** a mock study, analysis, or Dashboard view surfaces grade taxonomy labels, tumour subregion labels, MRI sequences, or file format candidates
- **THEN** those values are tagged with `labelGovernance: 'provisional-open-decision'` and their PRD open-decision reference (`OD-01`–`OD-04`) so they are never presented as established clinical standards
