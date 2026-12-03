# Design

## Context

The repository currently contains a fresh Vite 8 + React 19 + TypeScript 6 starter application (`src/App.tsx`, `src/main.tsx`, `src/index.css`, `src/App.css`). Packages for `tailwindcss` (`@tailwindcss/vite`), `react-router-dom`, `lucide-react`, and `recharts` are already installed in `package.json`, while `vite.config.ts` currently registers only `@vitejs/plugin-react`. No `openspec/specs/` or `docs/Adrs/` files have been populated yet; `docs/prd.md` is the active baseline specification and identifies open research/technical decisions (`OD-01`–`OD-12`).

See `proposal.md` for motivation and Milestone 1 boundaries, and `specs/frontend-app-shell/spec.md` and `specs/mock-research-domain/spec.md` for behavioral requirements.

## Goals / Non-Goals

**Goals:**
- Configure Tailwind CSS v4 cleanly via `@tailwindcss/vite` and establish a light medical-research design token palette with navy and blue accents.
- Implement a responsive React Router v7 application shell with a collapsible desktop sidebar, toggleable mobile navigation drawer, active route highlighting, contextual top header, persistent illustrative-data disclaimer, and reusable layout primitives.
- Implement the Dashboard (`/`) as a functional, polished overview page presenting illustrative summary cards, recent research cases, recent activity, MRI-only baseline status, and MRI + FMISO PET pending paired-data status.
- Establish a strictly typed frontend domain layer (`src/types/`) separated from fictional, de-identified demonstration fixtures (`src/data/`) that clearly separates confirmed technical/study metadata from provisional research labels (`OD-01`–`OD-05`).
- Provide lightweight placeholder pages for the remaining six PRD Section 06 navigation modules (`/analyses/new`, `/cases`, `/results`, `/comparison`, `/settings`, `/admin`) plus a fallback route.

**Non-Goals:**
- Implementing interactive workflows on the remaining six module routes (case CRUD, MRI upload/validation, 2D slice viewer, analysis execution, PDF export, experiment comparison charts, settings persistence, or admin forms).
- Adding authentication, RBAC enforcement, backend API clients, databases, or cloud storage.
- Using `recharts` in Milestone 1 (deferred to dashboard/comparison milestones).
- Freezing unresolved PRD decisions (`OD-01`–`OD-12`) or presenting provisional grade/segmentation labels as established clinical standards.

## Decisions

### 1. Tailwind CSS v4 via `@tailwindcss/vite`
- **Decision**: Register `tailwindcss()` from `@tailwindcss/vite` in `vite.config.ts`, replace the Vite starter CSS in `src/index.css` with `@import "tailwindcss";` and `@theme` tokens (light slate background `#f8fafc`, crisp white surfaces `#ffffff`, navy `#0f294a` / `#1e3a5f` accents, clinical blue `#2563eb` interactive states), and remove unused starter `src/App.css` and template assets references.
- **Rationale**: `@tailwindcss/vite` v4 is already installed in `package.json` and avoids introducing extra PostCSS configuration files.
- **Alternatives considered**: Keeping vanilla CSS modules or installing Tailwind v3 PostCSS config. Rejected because Tailwind v4 is already a project dependency and enables consistent utility-driven spacing and typography.

### 2. React Router v7 nested layout routing
- **Decision**: Define centralized route metadata (`src/config/navigation.ts`) shared between `BrowserRouter` routes and the sidebar/header navigation. Use a parent layout route (`AppShell`) rendering `<Outlet />` for:
  - `/` (Dashboard — functional overview page)
  - `/analyses/new` (New Analysis — lightweight placeholder)
  - `/cases` (Cases / History — lightweight placeholder)
  - `/results` (Analysis Results — lightweight placeholder)
  - `/comparison` (Research Comparison — lightweight placeholder)
  - `/settings` (Settings — lightweight placeholder)
  - `/admin` (Administration — lightweight placeholder)
  - `*` (Not-Found fallback inside the shell)
- **Rationale**: Sharing a single route/navigation registry keeps sidebar labels, active route highlights, page titles, subtitles, and route paths synchronized without duplication.
- **Alternatives considered**: Separate hardcoded route tables and sidebar lists, or hash/state-based tab switching. Rejected due to drift risk and lack of deep-linkable URLs.

### 3. Light-surface shell, collapsible desktop sidebar, and mobile drawer
- **Decision**: Use a clean light surface across sidebar (`bg-white` with `border-slate-200`), header (`bg-white/95`), and workspace canvas (`bg-slate-50`), paired with deep navy brand identity (`#0f294a`) and blue (`#2563eb` / `#eff6ff`) active route highlights and focus rings.
  - **Desktop (`>=1024px`)**: Persistent left sidebar supporting collapse/expand toggle (`w-64` expanded with section headers + labels, `w-20` collapsed compact icon rail with accessible `title`/`aria-label` and active highlight).
  - **Mobile/Tablet (`<1024px`)**: Sidebar hidden off-canvas and opened via a header menu trigger as a slide-over drawer with backdrop and close button; auto-closes upon route selection.
  - **Grouping**: Links grouped into **Research Workspace** and **Platform & Governance** per PRD Section 06.
  - **Disclaimer**: `DisclaimerBanner` remains persistently visible inside the shell layout across every route.
- **Rationale**: Keeps navigation clean and ergonomic across viewports while preserving PRD grouping and persistent non-diagnostic visibility.
- **Alternatives considered**: Fixed uncollapsible desktop sidebar or bottom tab bar. Rejected because a collapsible sidebar gives imaging researchers more horizontal workspace on demand while remaining responsive.

### 4. Functional Dashboard overview vs. lightweight placeholders
- **Decision**: Build composable primitives under `src/components/layout/` (`AppShell`, `SidebarNav`, `TopHeader`, `DisclaimerBanner`) and `src/components/ui/` (`PageContainer`, `PageHeader`, `SectionCard`, `StatusBadge`, `ProvisionalTag`, `ModulePlaceholder`).
  - **Dashboard (`/`)**: Composes `PageContainer`, `PageHeader`, `SectionCard`, `StatusBadge`, and `ProvisionalTag` to render:
    1. Illustrative summary KPI cards (de-identified cases, illustrative MRI-only runs, pending multimodal experiments, open PRD decisions).
    2. Modality pipeline status comparison cards: **MRI-Only Baseline** (active demonstration baseline) and **MRI + FMISO PET Multimodal** (`pending-paired-data` / gated until paired data and validated fusion model exist).
    3. Recent de-identified research cases table/list (`GLI-DEMO-*`, modality mode, provisional sequence/grade indicator clearly tagged as provisional).
    4. Recent activity feed (illustrative job lifecycle events with timestamps, modality, and model version provenance).
  - **Remaining 6 routes**: Render `ModulePlaceholder` with planned PRD scope, Milestone 1 exclusion notes, and quick link back to Dashboard.
- **Rationale**: Delivers an immediately informative research workspace landing page on `/` while keeping the remaining six modules cleanly scoped as Milestone 1 placeholders.
- **Alternatives considered**: Making all 7 pages empty placeholders or building full interactive CRUD/charts in Milestone 1. Rejected to satisfy the approved Milestone 1 refinement boundaries.

### 5. Domain model separation and confirmed vs. provisional metadata
- **Decision**: Define TypeScript interfaces in `src/types/domain.ts` and fictional fixtures in `src/data/mockResearchData.ts` (including Dashboard overview selectors/summaries). Structurally separate:
  - **Confirmed metadata** (`confirmedMetadata` / core fields): de-identified `caseId` (`GLI-DEMO-*`), `modalityMode` (`'mri-only' | 'mri-pet'`), `actualModalities`, `availabilityStatus` (`'available' | 'pending-paired-data' | 'planned'`), `jobStatus`, `modelVersion`, `experimentId`, timestamps, and `isIllustrative: true`.
  - **Provisional research metadata** (`ProvisionalResearchField<T>` wrapper carrying `labelGovernance: 'provisional-open-decision'`, `openDecisionRef: 'OD-01' | 'OD-02' | 'OD-03' | 'OD-04' | 'OD-05'`, and `note`): candidate grade labels, candidate tumour subregion labels, candidate MRI sequences, and candidate file formats.
- **Rationale**: Preserves strict TypeScript 6 compiler compatibility (`noUnusedLocals`, `verbatimModuleSyntax`, `erasableSyntaxOnly`—using string literal unions and `import type` instead of `enum`) and prevents UI components from accidentally presenting provisional labels as established clinical standards.
- **Alternatives considered**: Using plain unlabeled strings or finalized BraTS/WHO enums. Rejected because PRD `OD-01`–`OD-05` remain unapproved open decisions.

## Risks / Trade-offs

- **TypeScript 6 strict compiler flags** (`erasableSyntaxOnly`, `verbatimModuleSyntax` in `tsconfig.app.json`) → Use `import type` for type-only imports and union string literal types instead of TypeScript `enum` declarations so `tsc -b` passes cleanly.
- **Provisional labels being misread as clinical standards** → Wrap candidate grade/segmentation/sequence/format values in `ProvisionalResearchField<T>` and render an explicit `ProvisionalTag` indicator wherever they appear on the Dashboard.
- **Illustrative Dashboard counts being mistaken for clinical outcomes** → Every summary card, case row, and activity item is backed by `isIllustrative: true` mock fixtures and paired with the persistent `DisclaimerBanner` and card-level illustrative badges.
- **Unconfirmed PRD open decisions (`OD-01`–`OD-12`)** → Keep open-decision metadata isolated in `src/types/domain.ts` and `src/data/mockResearchData.ts` so future updates require only localized changes.

## Open Questions

- **OD-01 through OD-05 (PRD Open Decisions)**: Final grade taxonomy, tumour subregion labels, required MRI sequences, canonical file format, and paired MRI + FMISO PET dataset availability remain open for the AI/research team and mentor; they do not block Milestone 1 because the domain layer models them explicitly as provisional/pending.
- **Role switcher / authentication strategy**: PRD Section 05 defines Doctor, Researcher, and Administrator roles; Milestone 1 includes Settings and Administration routes in navigation without authentication or RBAC enforcement (`AUTH-01`/`AUTH-02`), leaving role simulation or authentication design to a subsequent milestone.
