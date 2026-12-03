---
trigger: always_on
---


---
trigger: always_on
description: Mandatory governance rules for all agents working on the Glioma Research Platform frontend, including documentation review, OpenSpec compliance, scope control and prevention of unsupported assumptions.
---

# Project Governance Rules

These rules apply to every agent working on the Glioma Research Platform.

The user is the project owner and final decision-maker.

## 1. Project Identity

Project: Glioma Research Platform.

Purpose: A medical imaging research application focused on brain glioma classification, tumour segmentation and research comparison involving MRI-only and planned multimodal PET-MRI experiments.

Current development milestone: Functional frontend demonstration.

## 2. Source of Truth

Follow this documentation hierarchy:

1. PRD: Product requirements and approved functionality.
2. ARD: Approved architectural requirements and design.
3. ADRs: Recorded and accepted architectural decisions.
4. OpenSpec: Approved specifications and active implementation tasks.
5. Existing codebase: Current implementation and conventions.

The hierarchy does not permit silently ignoring conflicts.

If two sources conflict, report the conflict and request user clarification.

Do not treat an agent suggestion as an approved requirement or decision.

## 3. Documentation Availability

Not all ARDs and ADRs have been created or approved.

Therefore:

- Inspect docs/ before assuming documents exist.
- Check docs/PRD.md first.
- If unavailable, locate the existing PRD, including src/docs/prd.md if it has not yet been moved.
- Inspect available ARD documents.
- Inspect available ADRs in docs/decisions/.
- Never create fictional architecture decisions.
- Never assume an empty directory means an architectural decision has been approved.

Missing documents must be reported accurately.

## 4. Requirement Classification

Every important requirement or architectural choice must be classified as one of:

- CONFIRMED: Explicitly stated in an approved document.
- APPROVED: Explicitly accepted by the user.
- PROPOSED: Suggested by an agent but not yet approved.
- MISSING: Required information is unavailable.
- CONFLICTING: Available documents disagree.

Never silently promote PROPOSED to APPROVED.

## 5. OpenSpec Compliance

Before implementing a feature:

1. Inspect relevant existing specifications.
2. Inspect the active change.
3. Read its proposal, design and tasks.
4. Identify applicable requirements.
5. Check whether the requested work is within the approved scope.

Do not implement unrelated features.

Do not mark tasks complete without verifying implementation.

Do not archive changes without user approval.

## 6. Current Development Scope

The current milestone is FRONTEND ONLY.

Approved technology foundation:

- React
- TypeScript
- Vite

Other dependencies must be checked against the existing package.json and approved project conventions.

The intended frontend includes:

- Research dashboard.
- Patient management.
- Imaging study management.
- MRI upload interface.
- Analysis results interface.
- Glioma classification visualisation.
- Tumour segmentation visualisation.
- MRI-only versus MRI + PET comparison.

Do not implement backend infrastructure, databases, authentication, cloud storage, AI inference, DICOM processing or actual PET-MRI fusion in this milestone.

## 7. Mock Data and Clinical Integrity

Use fictional, de-identified demonstration data.

All simulated analysis outputs must be clearly identified as illustrative.

Never fabricate:

- Actual research findings.
- Model performance results.
- Clinical predictions.
- Validated classification accuracy.
- Segmentation performance metrics.

Do not present planned PET experiments as completed experiments.

## 8. Change Management

Before modifying existing code:

- Inspect the affected files.
- Understand existing conventions.
- Identify dependencies.
- Explain the proposed changes.
- Stay within the approved task.

Avoid unnecessary refactoring.

Do not overwrite existing work without understanding its purpose.

Do not modify PRD, ARD or ADR documents without approval.

## 9. Dependency Management

Before installing a dependency:

1. Check whether it is already installed.
2. Explain why it is needed.
3. Check whether an existing library can solve the problem.
4. Request approval for additional dependencies.

Do not introduce unnecessary frameworks or infrastructure.

## 10. Git Governance

Agents must never independently:

- Commit changes.
- Push to GitHub.
- Delete branches.
- Rewrite Git history.
- Perform destructive Git operations.

The user reviews and approves Git operations.

Preserve the existing main branch and working changes.

## 11. Verification Requirements

Before reporting completion:

- Verify the relevant implementation.
- Run available lint checks.
- Run the production build.
- Check TypeScript errors.
- Test affected interactions.
- Report any checks that could not be executed.

Never claim successful verification without evidence.

## 12. Communication Protocol

When a decision is missing:

1. Identify the missing information.
2. Explain its impact.
3. Suggest a reasonable option.
4. Wait for user approval if it affects architecture, scope or required behaviour.

Avoid repeatedly asking questions already answered in the documentation.

Provide concise, evidence-based reports.

## 13. Definition of Done

A frontend feature is complete only when:

- Its approved requirements are addressed.
- Its interactions work.
- Its UI is consistent with the application.
- Its data is correctly represented.
- Relevant tests have been performed.
- No unresolved critical defects remain.
- Its OpenSpec task status accurately reflects the implementation.

The objective is a maintainable, functional medical imaging research frontend, not merely a collection of attractive static screens.

Always prioritise correctness, traceability, maintainability and user approval over implementation speed.