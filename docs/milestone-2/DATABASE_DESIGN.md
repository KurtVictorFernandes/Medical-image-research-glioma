# Database Design

## Conventions

PostgreSQL; SQLAlchemy 2 ORM; Psycopg 3 driver; Alembic migrations. Use UUID primary keys generated server-side, UTC `TIMESTAMPTZ` creation/update columns, foreign keys, explicit enums or checked text values, and indexes for foreign-key lookup and common filters. Use migrations, not runtime schema creation. Names and status values below are proposed; unresolved items are called out at the end.

## Relationships

```text
Role 1---* User *---* Role (via user_roles if multi-role is approved)
User 1---* Case (created_by)
Case 1---* ImagingStudy 1---* ImagingFile
Case 1---* AnalysisJob 1---* AnalysisResult
ModelVersion 1---* AnalysisJob
Experiment 1---* AnalysisJob (optional link)
Experiment 1---* EvaluationMetric
User 1---* AuditEvent
Case 1---* GeneratedReport; AnalysisJob 1---* GeneratedReport
```

## Tables

| Table | Primary key and important fields | Foreign keys, uniqueness, indexes |
|---|---|---|
| `roles` | `id UUID`, `name`, `description`, `created_at` | Unique `name` |
| `users` | `id UUID`, `username`, `password_hash`, `is_active`, timestamps | Unique `username`; never persist plaintext passwords |
| `user_roles` | Composite PK (`user_id`, `role_id`) | FKs to users/roles, `ON DELETE RESTRICT`; index `role_id`. If exactly one role is selected, a `role_id` FK on users is a simpler alternative. |
| `cases` | `id UUID`, `case_ref`, `created_at`, `status`, nullable `notes`, `created_by` | Unique `case_ref`; FK `created_by -> users.id`; indexes `(created_at DESC)`, `status`; no identity mapping fields |
| `imaging_studies` | `id UUID`, `case_id`, `created_at`, `modality_mode`, `status`, optional `acquired_at` | FK to cases; index `(case_id, created_at DESC)`. Mode values distinguish MRI-only and MRI+PET intent; actual inputs must be recorded separately. |
| `imaging_files` | `id UUID`, `study_id`, `modality`, `object_key`, `original_name` (optional), `media_type`, `size_bytes`, `checksum`, `validation_status`, timestamps | FK to studies; unique `object_key`; index `(study_id, modality)`; bytes are never stored in this table |
| `model_versions` | `id UUID`, `model_key`, `version`, metadata JSONB, `created_at` | Unique `(model_key, version)` |
| `experiments` | `id UUID`, `experiment_key`, `title`, `modality_mode`, `dataset_version`, `split_definition`, `status`, `created_at` | Unique `experiment_key`; status `planned/available/retired` proposed; no assumption that PET data exists |
| `analysis_jobs` | `id UUID`, `case_id`, optional `study_id`, `model_version_id`, optional `experiment_id`, `status`, `submitted_at`, `started_at`, `completed_at`, `failure_code` | FKs to case/study/model/experiment; indexes `(case_id, submitted_at DESC)`, `status`, `experiment_id` |
| `analysis_results` | `id UUID`, `analysis_job_id`, `result_type`, JSONB `payload`, `created_at`, `is_illustrative` | FK to job; unique `(analysis_job_id, result_type)`; payload schema/provenance required. No unsupported taxonomy or clinical claim. |
| `evaluation_metrics` | `id UUID`, `experiment_id`, `task_key`, `metric_key`, nullable `label_key`, numeric `value`, `unit`, `evaluation_metadata` JSONB | FK to experiment; index `(experiment_id, task_key, metric_key)`; only populated with approved, provenance-backed evaluation data |
| `audit_events` | `id UUID`, nullable `actor_user_id`, `event_type`, `resource_type`, nullable `resource_id`, `occurred_at`, `request_id`, safe JSONB metadata | FK to user with `SET NULL`; indexes `(occurred_at DESC)`, `(resource_type, resource_id)`; append-only; exclude credentials, direct identifiers, and image content |
| `generated_reports` | `id UUID`, `case_id`, optional `analysis_job_id`, `object_key`, `report_version`, `created_at` | FKs to case/job; unique `object_key`; index `(case_id, created_at DESC)`; report bytes live in storage |

## Status fields

- Cases: proposed initial `active`; additional states require approval. Do not infer deletion/archival semantics.
- Studies/files/jobs: future-facing states may include `created`, `validating`, `ready`, `failed`; job lifecycle may include `queued`, `processing`, `completed`, `failed`, but only case records are implemented initially.
- Experiments: `planned`, `available`, `retired` are proposed registry states, not claims of execution or validation.
- Results and metrics include provenance and illustrative/validation state. Do not create mock clinical metrics.

## Constraints and privacy

Case reference is opaque, unique, and not derived from a person's identity. Optional notes are nullable and subject to an approved policy. Pattern filters can catch some email/phone-like strings but cannot reliably identify all names or identifiers; do not describe such filters as a guarantee. Do not collect real patient data. Use FK `RESTRICT` by default for retained research records; deletion behavior awaits retention and governance decisions. Store large imaging and report objects in separate storage and keep only metadata/object keys in PostgreSQL.

## Initial migration scope

Create only the minimum tables required by approved authentication/RBAC and case management. The broader schema above is a target relationship model; studies, files, analyses, results, experiments, metrics, and reports should be introduced by later migrations when their endpoints and workflows are approved. Audit events may begin with case create/read events if the security design approves those events.

## Unresolved decisions

One role per user vs many; case status vocabulary; note policy; public case-reference format; case deletion/retention; user identity/login key; JSONB result versioning; experiment comparability metadata; metric units/label keys; object-store choice and checksum algorithm.
