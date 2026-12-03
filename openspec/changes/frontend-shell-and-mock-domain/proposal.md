# Proposal

## Why

The Glioma Research Platform currently consists only of the default Vite + React + TypeScript starter template and lacks an application shell, navigation architecture, styling setup, and typed domain structures. Establishing a cohesive frontend shell, a functional research overview Dashboard, and a fictional, de-identified mock domain foundation now enables subsequent milestones (case/study management, MRI upload, analysis results, and research comparison) to be built consistently within the PRD's medical-research framing and non-diagnostic integrity guardrails.

## What Changes

- Configure Tailwind CSS (`@tailwindcss/vite`) with a clean light medical-research visual system using navy and blue accents, consistent typography, and spacing tokens.
- Configure React Router (`react-router-dom`) with routes covering all primary navigation areas defined in PRD Section 06 (Dashboard, New Analysis, Cases / History, Analysis Results, Research Comparison, Settings, and Administration), plus a fallback route.
- Build a responsive application shell featuring a collapsible desktop sidebar, toggleable mobile navigation drawer, contextual top application header, active route highlighting, main content container, and reusable layout primitives using `lucide-react` icons.
- Display a persistent, clear illustrative demo-data and research-prototype disclaimer across the shell so simulated outputs are never mistaken for clinically validated diagnostics.
- Define TypeScript domain interfaces and fictional, de-identified demonstration datasets for patient cases, imaging studies/modalities (MRI-only and planned/pending MRI + FMISO PET), illustrative analysis records, and research experiment metadata, clearly distinguishing confirmed technical/study metadata from provisional research labels tied to PRD open decisions (`OD-01`–`OD-05`).
- Implement the Dashboard (`/`) as a functional overview page presenting illustrative summary cards, recent research cases, recent activity, MRI-only baseline status, and MRI + FMISO PET pending paired-data status, while rendering lightweight placeholder views for the remaining six module routes with strict Milestone 1 exclusions preserved.

## Capabilities

### New Capabilities
- `frontend-app-shell`: Responsive medical-research application shell, Tailwind CSS design tokens, React Router navigation, collapsible desktop sidebar, mobile drawer, active route highlighting, persistent illustrative demo-data disclaimer, functional Dashboard overview, and lightweight placeholder views for the remaining six routes.
- `mock-research-domain`: Typed frontend domain models and fictional, de-identified demonstration datasets for cases, studies, illustrative analyses, and experiment metadata, distinguishing confirmed metadata from provisional research labels aligned with PRD traceability and modality-integrity rules.

### Modified Capabilities
<!-- None: no existing specifications exist in openspec/specs/ yet. -->

## Impact

- **Application entry & styling**: Replaces the Vite starter UI in `src/App.tsx`, `src/index.css`, `src/App.css`, and `index.html`.
- **New frontend modules**: Introduces layout components, the functional Dashboard page, six lightweight module placeholder pages, TypeScript domain types, and mock data modules under `src/`.
- **Dependencies**: Uses already-installed `react`, `react-dom`, `react-router-dom`, `tailwindcss`, `@tailwindcss/vite`, and `lucide-react` (no new packages added).
- **Exclusions preserved**: No backend APIs, databases, authentication, file upload/image processing, 2D medical viewer, real AI inference, or PET-MRI fusion are implemented.
