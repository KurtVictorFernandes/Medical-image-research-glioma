AGENTS.md — Glioma Research Platform

1. Project Overview

This project is a Glioma Research Platform focused on multimodal PET–MRI fusion research for brain glioma analysis.

The platform aims to support:

- Glioma grade classification.
- Brain tumour subregion segmentation.
- MRI-only analysis.
- Research comparison between MRI-only and MRI + PET experiments.
- Research into uncertainty estimation, out-of-distribution (OOD) detection and adversarial detection.

The current development milestone is a frontend-only interactive demonstration.

2. Documentation and Sources of Truth

Before starting any task, read the relevant project documentation.

Use the following sources:

1. "docs/PRD.md" — Product requirements and functional scope.
2. ".agents/rules/project-governance.md" — Mandatory project governance.
3. ".agents/agents/frontend-engineer.md" — Frontend implementation responsibilities.
4. ".agents/agents/qa-reviewer.md" — QA and verification responsibilities.
5. "docs/ARD/" — Architecture requirements, when available.
6. "docs/decisions/" — Architecture decision records, when available.
7. "openspec/" — Approved specifications and active change documents.

If a document or decision is missing, do not invent its contents.

If documentation conflicts:

- Identify the conflict.
- Explain its impact.
- Ask for clarification when necessary.
- Do not silently choose one interpretation.

3. Current Development Scope

Allowed

- React and TypeScript frontend development.
- Vite application configuration.
- Tailwind CSS styling.
- React Router navigation.
- Lucide React icons.
- Recharts visualisations.
- Interactive UI components.
- Mock patient and imaging-study data.
- LocalStorage for demo persistence.
- Responsive layouts and accessibility improvements.

Not allowed in the current milestone

Do not implement:

- Backend APIs.
- PostgreSQL or other database integration.
- Authentication or real role-based access control.
- Cloud file storage.
- Actual MRI/PET image processing.
- Actual AI/ML inference.
- Actual PET–MRI fusion.
- Real clinical predictions.

These may be considered in future milestones only after approval.

4. Medical Data Integrity

This is a research demonstration, not a clinically validated diagnostic system.

All patient and study data must be fictional and de-identified.

All simulated predictions, classifications, segmentation overlays, uncertainty values and performance metrics must be clearly labelled as illustrative or simulated.

Never present mock results as real clinical findings.

MRI-only and MRI + PET experiments must be distinguished clearly.

Do not claim that PET–MRI fusion has been implemented or validated when paired data and actual model inference are unavailable.

5. Technology Stack

Use the existing project setup:

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- Recharts
- LocalStorage for demo persistence

Before adding a new dependency:

1. Check whether the functionality already exists in the project.
2. Explain why the dependency is needed.
3. Obtain approval before installing it.

Do not replace the existing technology stack without approval.

6. OpenSpec Development Workflow

Follow the project's installed OpenSpec workflow.

For each feature:

1. Explore the relevant requirements.
2. Create an OpenSpec proposal.
3. Define specifications and design.
4. Create an implementation task list.
5. Present the proposal for approval.
6. Implement only after approval.
7. Verify the implementation against the approved specification.
8. Update documentation when necessary.

Do not implement unapproved features or bypass OpenSpec for significant changes.

7. Coding Standards

- Use TypeScript with strict typing.
- Avoid unnecessary "any" types.
- Use reusable React components.
- Keep components modular and maintainable.
- Separate mock data from UI components.
- Use consistent naming conventions.
- Handle loading, empty and error states.
- Ensure responsive design.
- Avoid duplicated code.
- Keep the UI clean and suitable for an academic research demonstration.

8. Agent Responsibilities

Frontend Engineer

- Implements approved frontend requirements.
- Follows the PRD, governance rules and OpenSpec specifications.
- Reports assumptions and unresolved requirements.
- Does not independently expand project scope.

QA Reviewer

- Independently reviews completed implementations.
- Checks compliance with the PRD and approved OpenSpec specifications.
- Identifies functional, UI and accessibility issues.
- Reports defects and their severity.
- Does not approve its own implementation on behalf of the user.

9. Git and File Safety

- Do not delete or overwrite important project files without approval.
- Do not modify the PRD or architecture documents without approval.
- Do not commit or push changes without explicit user approval.
- Do not perform destructive Git operations without approval.
- Keep changes limited to the approved task.

10. Communication Requirements

Before implementation, provide:

- Requirements being addressed.
- Files expected to change.
- Implementation approach.
- Dependencies required.
- Any unresolved decisions.

After implementation, report:

- Features completed.
- Files created or modified.
- Tests and checks performed.
- Build and lint results.
- Known limitations.
- Requirements not yet implemented.

When uncertain, ask rather than inventing requirements.

11. Definition of Done

A task is complete only when:

- It satisfies the approved OpenSpec specification.
- It follows the PRD and project governance.
- It works as intended.
- It has been tested.
- It introduces no known build or lint errors.
- Mock and simulated medical data are clearly labelled.
- QA findings have been reported.
- Documentation has been updated where required.