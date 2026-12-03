# Milestone 2 Architecture Requirements

## Status and sources

Proposed architecture for review; not an implementation authorization. The PRD is authoritative for product and privacy constraints. It recommends a separated web/API/metadata-storage architecture and leaves database product and hosting open. PostgreSQL is selected here per the project owner's Milestone 2 direction. This document supplements, and does not overwrite, the PRD.

## Logical architecture

```text
React + TypeScript + Vite
        | HTTPS / REST (localhost HTTP for local development only)
        v
FastAPI application
  |-- authentication and server-side RBAC
  |-- case/study/analysis services
  |-- audit service
  |-- storage interface ----> local development storage (outside public web root)
  |-- preprocessing interface (contract only; no execution)
  |-- inference interface (contract only; no execution)
        |
        v
PostgreSQL <--- SQLAlchemy 2 / Psycopg 3; Alembic schema migrations
```

The browser communicates only with the REST API. Database credentials and storage paths remain backend-only environment configuration. API, persistence, storage, preprocessing, and inference contracts are separate modules so later implementations can be substituted without coupling the frontend to model or storage internals.

## Component requirements

- **Frontend:** preserve current app shell and navigation; use typed API client functions built on `fetch`; provide loading, empty, validation, authorization, and server-error states.
- **API:** FastAPI routers, request/response schemas, service layer, dependency-injected DB sessions, authorization dependencies, and consistent error responses.
- **Persistence:** SQLAlchemy 2 typed ORM models; PostgreSQL constraints as final integrity boundary; Alembic migrations only for schema changes.
- **Authentication/RBAC:** authenticate requests and authorize each protected operation on the server. Do not treat hidden UI controls as access control. Passwords use a modern adaptive password hash; never store plaintext or reversible passwords.
- **Image storage:** `StorageBackend` interface for put/get/delete operations and opaque object keys. Initial local implementation stores files outside public/static directories. PostgreSQL stores metadata and object references only.
- **Preprocessing/inference:** define narrow request/result interfaces and provenance fields only. No workers, model loading, medical image parsing, or inference are implemented in this case-management increment.
- **Audit:** append-only event records for security-relevant actions, without secrets, image bytes, or direct identifiers.
- **Configuration:** environment variables or an untracked local environment file; provide a safe example file containing placeholders only. Fail startup on missing required settings outside explicitly configured development mode.

## Deployment and boundaries

Initial target is local development. Bind the API to loopback unless deployment security is separately approved. Configure explicit frontend origins for CORS. Use TLS for any network-accessible deployment. No cloud services, PACS, authentication provider, or production hosting assumptions are made here.

## Non-functional requirements

Use migrations reproducibly; constrain DB connections; validate all API inputs; return no stack traces or secret values to clients; log correlation IDs and audit events without sensitive payloads; test authorization and persistence against PostgreSQL. Do not claim legal/regulatory compliance or clinical validation.

## Unresolved architecture decisions

Authentication/session mechanism; role/permission matrix; local vs designated server deployment; Python version and package manager; secrets injection; backup/restore target; retention configuration source; CORS origins; approved note policy; and whether the first increment includes user/role administration or only a pre-provisioned local account.
