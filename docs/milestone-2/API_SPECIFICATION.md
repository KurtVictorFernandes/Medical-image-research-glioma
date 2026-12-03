# REST API Specification

## Conventions

Base path `/api/v1`; JSON request/response bodies; UUID resource IDs; UTC ISO-8601 timestamps; pagination uses `limit` and `offset`; errors use a stable `{ "detail": "...", "code": "..." }` shape. Protected routes require authenticated identity and server-side authorization. Credentials and database secrets never enter frontend configuration. Exact auth mechanism, token/session policy, and CORS origins remain unresolved.

## Milestone 2 implementation scope

| Method and path | Purpose | Access / behavior |
|---|---|---|
| `POST /auth/login` | Authenticate user | Implement only after auth mechanism is approved; rate-limit and audit without logging secrets |
| `POST /auth/logout` | End session | Depends on selected session/token mechanism |
| `GET /auth/me` | Current user and roles | Authenticated |
| `POST /cases` | Create a case | Authenticated and authorized; server generates UUID/time and opaque case reference or validates approved supplied reference |
| `GET /cases` | List permitted cases | Authenticated; pagination and filters limited to approved metadata |
| `GET /cases/{case_id}` | Retrieve a case | Authenticated; 404 if absent or not visible per policy |

Authentication is required by the PRD for protected areas, but its implementation design is not approved. Do not implement case endpoints as publicly accessible. If authentication is explicitly deferred for a strictly local prototype, record that exception and bind the API to loopback; it does not satisfy the PRD authentication requirement.

### Case schemas

`POST /cases` request: `{ "notes": "optional text" }`; case reference input is omitted if server-generated, or supplied only if the approved project policy chooses that approach. Response: `{ "id": "uuid", "case_ref": "opaque de-identified reference", "created_at": "UTC timestamp", "status": "active", "notes": null }`. The status shown is a proposal pending approval. Reject duplicate references (409), invalid fields (422), unauthorized requests (401/403), and unexpected server failures (500 without internals). Notes safeguards must be approved; pattern checks do not guarantee detection of every identifier.

## Later milestone endpoints (not implemented in initial case increment)

| Method and path | Purpose | Notes |
|---|---|---|
| `GET/POST /cases/{case_id}/studies` | List/create imaging studies | No assumed sequences or paired PET availability |
| `GET /studies/{study_id}` | Retrieve study metadata | Include actual modalities and explicit readiness/status |
| `POST /studies/{study_id}/uploads` | Request upload authorization/initiate upload | Storage abstraction, size/type limits, validation, and safe storage location required |
| `PUT /uploads/{upload_id}` or storage-specific transfer | Transfer image bytes | Exact transport is unresolved; never route large volumes through a DB blob |
| `POST /studies/{study_id}/validate` | Validate upload metadata | Requires approved formats and preprocessing contract |
| `POST /analyses` | Submit analysis job | No inference in initial case increment; requires validated inputs and approved model configuration |
| `GET /analyses/{analysis_id}` | Job status/provenance | Status lifecycle, retries, and authorization required |
| `GET /analyses/{analysis_id}/results` | Retrieve result records | No fabricated or unvalidated outputs |
| `GET/POST /experiments` | List/register research experiments | Metrics need dataset/model/task provenance and comparability qualification |
| `GET /experiments/{experiment_id}/metrics` | Retrieve evaluation metrics | Only real, approved evaluation outputs; no assumed paired PET data |

## Security and errors

Authorize every resource operation server-side and scope list/get to the user's permitted records. Validate all payloads and upload metadata on the server. Audit login, case creation/access, upload, analysis, report, role, and deletion events as those capabilities arrive. Never log passwords, tokens, image payloads, direct identifiers, or DB URLs. Apply request size/time limits. Return 401/403/404/409/422/429/500 as appropriate; do not leak whether a protected resource exists where policy requires concealment.

## Unresolved API decisions

Auth mechanism, CSRF requirements, token/session storage, role matrix, case-reference generation, notes policy, filter semantics, rate limits, upload protocol, supported file types, and API version/deprecation policy.
