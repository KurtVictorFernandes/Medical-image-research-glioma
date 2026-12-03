# Spec Delta

## Purpose

Provides the responsive medical-research application shell, collapsible desktop and mobile drawer navigation, active route highlighting, persistent illustrative-data disclaimer, functional Dashboard overview, and lightweight placeholder routes for the remaining platform modules.

## ADDED Requirements

### Requirement: Responsive application shell with collapsible desktop navigation
The application SHALL provide a responsive workspace shell featuring a collapsible left navigation sidebar on desktop viewports and a toggleable overlay navigation drawer on mobile and tablet viewports.

#### Scenario: Collapsing and expanding desktop sidebar navigation
- **WHEN** a user on a desktop viewport activates the sidebar collapse toggle
- **THEN** the desktop sidebar toggles between expanded (icon and label) and collapsed (compact icon rail) modes while keeping all navigation links accessible and preventing horizontal overflow

#### Scenario: Mobile viewport drawer open and dismiss
- **WHEN** a user on a mobile or tablet viewport activates the menu button in the header
- **THEN** the navigation drawer slides open over the workspace and closes when the user activates the close control, backdrop, or a navigation link

### Requirement: Primary navigation structure and active route highlighting
The application navigation SHALL expose all seven primary PRD modules grouped into Research Workspace (Dashboard, New Analysis, Cases / History, Analysis Results, Research Comparison) and Platform & Governance (Settings, Administration), with clear active route highlighting in expanded, collapsed, and mobile drawer states.

#### Scenario: Active route highlighting on navigation
- **WHEN** a user navigates to any primary module route
- **THEN** the matching navigation item displays an active visual highlight in both desktop sidebar states and the mobile drawer

### Requirement: Top application header context
The application header SHALL display the active module title and context subtitle, a mobile menu trigger on smaller viewports, and a non-diagnostic research-prototype status indicator.

#### Scenario: Header updates on route change
- **WHEN** the user navigates between platform routes such as Dashboard and Research Comparison
- **THEN** the top header updates to display the active module's title and concise context subtitle

### Requirement: Persistent illustrative demonstration disclaimer
The application shell SHALL render a persistent, clearly visible non-diagnostic disclaimer across all routes stating that the platform is a research prototype displaying fictional, de-identified demonstration data rather than clinically validated outputs.

#### Scenario: Disclaimer remains visible across routes
- **WHEN** a user views the Dashboard, any placeholder route, or the not-found route
- **THEN** the persistent non-diagnostic research-prototype and illustrative-data disclaimer remains visible and accessible

### Requirement: Clean light medical-research visual hierarchy
The application SHALL present a light-surface medical research interface with navy and blue visual accents, consistent typography, accessible keyboard focus indicators, and clear contrast across navigation, cards, and status badges.

#### Scenario: Keyboard focus navigation
- **WHEN** a user navigates interactive controls and sidebar links using the Tab key
- **THEN** each interactive element receives a visible focus indicator and conveys an accessible label

### Requirement: Functional research dashboard overview
The Dashboard route (`/`) SHALL render a functional overview populated from the mock research domain, including illustrative summary cards, recent de-identified research cases, recent analysis activity, MRI-only baseline status, and MRI + FMISO PET pending paired-data status.

#### Scenario: Viewing Dashboard research overview and modality status
- **WHEN** a user visits the Dashboard route (`/`)
- **THEN** the page displays illustrative summary metrics, recent `GLI-DEMO-*` cases, recent activity records, an available MRI-only baseline status panel, and a gated MRI + FMISO PET pending paired-data status panel with provisional labels clearly distinguished from confirmed metadata

### Requirement: Lightweight placeholder routes for remaining modules
The application SHALL provide lightweight placeholder views for New Analysis (`/analyses/new`), Cases / History (`/cases`), Analysis Results (`/results`), Research Comparison (`/comparison`), Settings (`/settings`), and Administration (`/admin`), plus a fallback view for unknown paths, stating planned PRD scope and Milestone 1 exclusions.

#### Scenario: Navigating to a remaining module placeholder
- **WHEN** a user navigates to `/analyses/new`, `/cases`, `/results`, `/comparison`, `/settings`, or `/admin`
- **THEN** the corresponding lightweight placeholder page renders its module title, planned PRD scope summary, and an explicit notice that interactive workflows are deferred to later milestones

#### Scenario: Navigating to an unknown route
- **WHEN** a user navigates to an undefined route path
- **THEN** the application renders a structured not-found state with a control to return to the Dashboard
