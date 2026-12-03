# Tasks

## 1. Tailwind CSS & Styling Foundation

- [x] 1.1 Configure `@tailwindcss/vite` in `vite.config.ts` alongside `@vitejs/plugin-react` and verify `npm run build` compiles with Tailwind CSS enabled.
- [x] 1.2 Replace starter styles in `src/index.css` with `@import "tailwindcss";` and light medical-research `@theme` design tokens (light slate/white surfaces, navy and blue accents, typography scale), remove unused `src/App.css`, update `index.html` title to "Glioma Research Platform", and verify styles apply cleanly without dark-mode starter overrides.

## 2. Typed Mock Research Domain

- [x] 2.1 Create TypeScript domain interfaces in `src/types/domain.ts` covering de-identified `ResearchCase`, `ImagingStudy`, `IllustrativeAnalysis`, `ActivityEntry`, `ModalityPipelineStatus`, `ExperimentRecord`, `ProvisionalResearchField<T>`, modality modes (`mri-only` | `mri-pet`), availability states (`available` | `pending-paired-data` | `planned`), and `openDecisionRef` (`OD-01`–`OD-05`), clearly separating confirmed metadata from provisional research labels, and verify `npx tsc -b` passes under `erasableSyntaxOnly` and `verbatimModuleSyntax`.
- [x] 2.2 Create fictional, de-identified demonstration datasets and Dashboard overview summaries in `src/data/mockResearchData.ts` using `GLI-DEMO-*` identifiers, explicit `isIllustrative: true` flags, MRI-only baseline status/records, `pending-paired-data` / `planned` MRI + FMISO PET status/records, recent activity entries, and `provisional-open-decision` labels (zero direct patient identifiers or fabricated clinical metrics), and verify TypeScript compilation passes.

## 3. Navigation Registry & Reusable Layout Components

- [x] 3.1 Create `src/config/navigation.ts` defining route paths, labels, context subtitles, Lucide icon identifiers, and navigation groups (`Research Workspace` and `Platform & Governance`) matching PRD Section 06, and verify all 7 module routes map cleanly without duplicate paths.
- [x] 3.2 Create reusable UI and layout primitives in `src/components/ui/` (`PageContainer`, `PageHeader`, `SectionCard`, `StatusBadge`, `ProvisionalTag`, `ModulePlaceholder`) with consistent light-surface spacing, navy/blue accents, and accessible focus styles, and verify TypeScript compilation passes.
- [x] 3.3 Create shell components in `src/components/layout/` (`DisclaimerBanner`, `SidebarNav`, `TopHeader`, `AppShell`) providing a collapsible desktop sidebar (expanded/icon-rail toggle), toggleable mobile navigation drawer, active route highlighting across all sidebar states, contextual route header, and always-visible non-diagnostic illustrative-data disclaimer, and verify keyboard navigation and toggle behavior.

## 4. React Router Configuration, Dashboard & Placeholder Routes

- [x] 4.1 Create the functional Dashboard overview page in `src/pages/DashboardPage.tsx` displaying illustrative summary cards, recent de-identified research cases, recent activity entries, MRI-only baseline status, and MRI + FMISO PET pending paired-data status, with provisional grade/subregion/sequence labels clearly distinguished from confirmed metadata, and verify it renders cleanly from `mockResearchData`.
- [x] 4.2 Create lightweight placeholder page components in `src/pages/` for the remaining six module routes—New Analysis (`/analyses/new`), Cases / History (`/cases`), Analysis Results (`/results`), Research Comparison (`/comparison`), Settings (`/settings`), and Administration (`/admin`)—plus a Not Found (`*`) fallback, clearly stating planned PRD scope and Milestone 1 exclusions.
- [x] 4.3 Wire `BrowserRouter` and nested `<AppShell />` routes in `src/App.tsx` (and clean `src/main.tsx` if needed), and verify navigating across `/` and all six placeholder routes plus an unknown route updates the header title, active sidebar item, and page content without runtime errors.

## 5. End-to-End Milestone Verification

- [x] 5.1 Run `npm run lint` and `npm run build` (`tsc -b && vite build`) and verify both succeed with zero warnings or errors.
- [x] 5.2 Verify the rendered application across desktop (`>=1024px`) and mobile (`<768px`) viewports (collapsible desktop sidebar, mobile drawer open/close, active route highlighting, persistent illustrative-data disclaimer, Dashboard overview panels, provisional-label indicators, and zero console errors).
