# Milestone 2 Requirements

## Purpose and boundary

Milestone 2 establishes a locally deployable, modular application backend and persistent case-management foundation. It preserves the existing React/TypeScript/Vite frontend and adds a REST API backed by PostgreSQL. The first usable workflow is creation, listing, and retrieval of fictional, de-identified cases.

This is a research demonstration, not a clinically validated system. Use fictional data only. MRI upload coordination may be designed here, but medical-image processing, preprocessing execution, inference, and PET-MRI fusion are not part of the initial case-management delivery.

## Confirmed requirements

- The existing React frontend is retained; backend code is separate and implemented with FastAPI, SQLAlchemy 2, Alembic, Psycopg 3, PostgreSQL, and REST.
- Cases have a server-generated unique identifier, unique de-identified reference, server-assigned creation time, status, and optional notes.
- Direct patient identifiers must not be collected in case records. Case references must not be derived from a real identity.
- Case records can be created, listed, and retrieved. The frontend Cases page integrates with these API operations.
- Enforce permissions server-side. Store secrets in environment-based configuration and never expose database credentials to frontend code.
- Keep image volumes outside PostgreSQL behind a storage abstraction. Do not store large MRI volumes as database blobs.
- Keep preprocessing and inference behind replaceable interfaces; do not execute AI inference in this milestone.
- Do not assume paired PET data exists or claim clinical validation.
- Preserve explicit distinction between confirmed metadata and unresolved research taxonomies.

## Acceptance criteria

1. A fictional case can be created through the UI and persisted in PostgreSQL across service restarts.
2. The UI lists persisted cases and opens a selected case; API responses include stable ID, de-identified reference, created time, status, and notes when present.
3. Duplicate case references are rejected with a useful client error; missing cases return 404.
4. The backend validates input and authorizes each protected case operation. No database secret is present in frontend assets or source.
5. Schema is created and evolved through Alembic migrations; a clean database can be upgraded from zero to head.
6. Image payloads are stored through a non-database storage interface. No image upload or processing is required for case-management acceptance.
7. Automated backend/API and frontend checks cover success, validation, authorization, persistence, and error paths.
8. All test/demo records are fictional and labels make no clinical claims.

## Explicit exclusions

No real patient data, MRI/PET image processing, AI inference, fusion, validated grades, segmentation taxonomy, clinical predictions, production deployment, or deletion workflow is included. The existing dashboard remains clearly illustrative unless a later approved change integrates persisted case counts.

## Unresolved decisions

- Authentication mechanism and session/token lifecycle; the PRD requires authenticated access and RBAC, but no mechanism is approved.
- Role assignment and final permission matrix details.
- Case status vocabulary and permitted transitions. Initial proposal: `active` only until lifecycle requirements are approved.
- Safe handling of optional free-text notes. Generic text screening cannot guarantee that all identifiers are detected; either approve a limited notes policy with validation and user warning or use structured notes.
- Case-reference format and whether it is generated or project-supplied. It must be opaque and unique.
- PostgreSQL hosting, supported Python version, environment provisioning, backups, and deployment topology.
- Retention duration and authorized deletion policy. Do not implement deletion until decided.
- CORS origins and whether the API is localhost-only during the demonstration.
- MRI sequence requirements, file formats, grade labels, subregion labels, paired PET availability, preprocessing contract, and inference implementation remain open and outside this delivery.
