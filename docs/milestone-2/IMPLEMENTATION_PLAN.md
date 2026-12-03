# Milestone 2 Implementation Plan

Implementation starts only after the Milestone 2 requirements, architecture, database design, API contract, and unresolved decisions are approved. Tasks are ordered by dependency. MRI upload and inference are not part of the initial case-management increment.

| ID | Task and dependency | Acceptance criteria | Testing requirements |
|---|---|---|---|
| M2-01 | Approve scope and resolve minimum blocking decisions: Python version/tooling, authentication approach or explicitly local-only exception, roles, case reference, status, note policy, DB provisioning. | Decisions recorded in approved change; no hidden assumptions. | Review traceability against PRD and this design set. |
| M2-02 | Establish isolated backend project and configuration (depends M2-01). | FastAPI service starts locally; backend dependencies are pinned/managed separately; secrets come from environment; no frontend credentials. | Startup/config tests; missing-secret behavior; dependency lock/install reproducibility. |
| M2-03 | PostgreSQL connection, SQLAlchemy 2 session layer, Alembic baseline (depends M2-02). | Connection is backend-only; migrations upgrade a clean database; no startup `create_all`. | Migration upgrade/downgrade policy checks; integration test against PostgreSQL. |
| M2-04 | User/role persistence and authentication/RBAC (depends M2-01–03). | Approved auth flow works; password hashes only; unauthorized users cannot call protected endpoints; roles checked server-side. | Hashing, login/logout, 401/403, inactive-user, and authorization tests. |
| M2-05 | Case model, migration, schemas, service, audit events (depends M2-03/04). | Unique opaque reference; server timestamp/ID; approved status; optional notes policy; no identity fields; audit event excludes secrets. | Constraints, duplicate reference, notes validation, FK, audit privacy, and persistence tests. |
| M2-06 | Case REST endpoints (depends M2-05). | Create/list/get endpoints follow API contract, pagination, authorization, and error shapes. | API tests for success, invalid/duplicate input, missing case, unauthorized access, list scope. |
| M2-07 | Frontend API client and Cases page integration (depends M2-06). | Existing shell preserved; create/list/retrieve use API; loading/empty/error/validation states shown; DB and demo data clearly distinguished. | UI interaction tests for create, list, retrieve, validation and API failure; TypeScript/lint/build. |
| M2-08 | Storage/preprocessing/inference interfaces only (may follow case workflow). | Interfaces describe boundaries and provenance without executing uploads, image parsing, or inference. | Contract/type tests only; verify no large blobs or model execution introduced. |
| M2-09 | End-to-end review and documentation closeout (depends M2-01–08). | Fresh setup instructions work; migration and API behavior documented; limitations/open items remain visible. | Full backend/frontend suite, migration test on clean DB, manual workflow, security review, lint/build. |

## Not included in this plan's first delivery

Actual imaging upload, DICOM/NIfTI parsing, medical image storage deployment, MRI sequence enforcement, paired PET workflows, preprocessing, background workers, AI inference, clinical results, and deletion/retention execution. Their API shapes remain future design contracts only.

## Approval dependencies / unresolved decisions

The plan cannot safely implement auth/RBAC until its mechanism and role policy are chosen. Optional free-text notes need an approved identifier-safety policy; heuristics cannot guarantee PII detection. Case status and reference format require project approval. Python/PostgreSQL/Docker are not currently available in the inspected environment, so local provisioning is a prerequisite. Retention/deletion and deployment beyond loopback remain out of scope until policy is set.
