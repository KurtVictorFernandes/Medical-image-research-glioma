PRODUCT REQUIREMENTS DOCUMENT
Multimodal Glioma
Analysis Platform
A doctor-oriented web application for MRI and FMISO PET analysis, glioma detection, grade classification, tumour subregion segmentation and research comparison.
CORE RESEARCH QUESTION
Does combining MRI and FMISO PET improve glioma classification and tumour subregion segmentation performance compared with MRI-only analysis?
DOCUMENT CONTROL
Document ID	GMA-PRD-001
Version	1.0 - Baseline draft
Status	Draft for team and mentor review
Prepared	2 December 2026
Audience	Project team, project mentor and research collaborators
Product stage	Final-year research prototype with an enterprise-oriented design path
DOCUMENT STATUS
This PRD establishes the product baseline. Items explicitly marked “Open decision”, “Proposed” or “Future” are not approved implementation commitments.


 Contents
REF	SECTION
01	Executive summary
02	Product context and vision
03	Goals, outcomes and non-goals
04	Scope and release strategy
05	Users, roles and permissions
06	Application structure and navigation
07	End-to-end user workflows
08	Functional requirements
09	AI/ML and research requirements
10	Data and medical imaging requirements
11	Reports and records
12	Security, privacy and auditability
13	Technical architecture recommendation
14	Non-functional requirements
15	Acceptance and validation plan
16	Risks, assumptions and dependencies
17	Open decisions register
18	Delivery roadmap
Appendix A	Glossary and terminology
Appendix B	Requirement priority definitions

HOW TO USE THIS DOCUMENT
Use the requirement IDs when discussing implementation, assigning work, writing test cases and reviewing scope. The team should update the open-decision register as dataset and infrastructure details become known.


 01. Executive summary
The Multimodal Glioma Analysis Platform is a web-based medical image analysis application intended primarily for doctors, with additional Administrator and Researcher roles. The application will let authorised users create de-identified patient cases, upload brain MRI scans and (when the validated fusion pipeline is available) FMISO PET scans, run AI analysis, review outputs, save analysis history and download PDF reports.
The product supports two analysis modes: MRI-only and MRI + FMISO PET. The central research objective is to evaluate whether multimodal imaging improves glioma presence detection, glioma grade classification and tumour subregion segmentation compared with an MRI-only baseline. A dedicated research comparison area will display the results of the two experiments side by side.
Classification is planned as a hierarchical workflow: first determine whether glioma is detected; when the model predicts glioma is present, proceed to grade classification. Segmentation will identify tumour subregions. The exact grade classes, subregion labels, MRI sequences and input file formats remain to be confirmed against the selected datasets and model design.
CURRENT CONSTRAINT
The team currently reports having MRI-only data. The MRI + PET upload and comparison experience can be designed now, but multimodal inference and any claim of improved performance depend on obtaining appropriate paired MRI–FMISO PET data, compatible labels and a validated fusion model.

This is a research prototype, not a clinically validated diagnostic device. Results are intended to support research and review. The interface must communicate uncertainty and limitations and must not present model outputs as a definitive diagnosis.
02. Product context and vision
2.1 Source project concept
The project introduction slide describes MRI as providing detailed structural information about the brain and FMISO PET as providing information about tumour hypoxia (low oxygen levels). It states the project aim as combining MRI and PET to improve glioma-region identification and segmentation compared with MRI alone. This PRD retains that aim and extends it into a product workflow based on the team’s subsequent clarifications.
2.2 Product vision
VISION STATEMENT
Provide a coherent, research-oriented workspace in which authorised users can manage de-identified imaging cases, run appropriate MRI-only or multimodal AI analysis, inspect predicted results and compare model performance in a traceable way.

2.3 Core product principles
•	Clinical-style clarity: present imaging and model outputs in a structured, understandable interface.
•	Research transparency: every result should be traceable to an analysis, model version, input modality and experiment configuration.
•	Honest modality handling: never label an MRI-only result as multimodal or imply PET fusion when PET was not used.
•	Data minimisation: use de-identified patient/case identifiers and store large image files separately from metadata.
•	Modular AI integration: keep detection, grading, segmentation, uncertainty, OOD and adversarial-detection components separable.
•	Phased delivery: prioritise a working 2D viewer and core workflows before advanced 3D or hospital integration.
03. Goals, outcomes and non-goals
3.1 Product goals
•	G-01: Allow a doctor to create and manage a de-identified patient case.
•	G-02: Support MRI upload and a future MRI + FMISO PET upload path.
•	G-03: Run an AI workflow that detects glioma presence, predicts grade when applicable, and segments agreed tumour subregions.
•	G-04: Present original images and AI outputs in an interactive 2D medical image viewer.
•	G-05: Save analysis metadata and results so authorised users can revisit prior cases.
•	G-06: Generate downloadable PDF reports linked to an analysis record.
•	G-07: Provide a research comparison workspace for MRI-only and MRI + PET experiment results.
•	G-08: Integrate FRODO OOD, EDL and unsupervised adversarial-input detection as modular research components when implementation and validation are ready.
3.2 Research outcomes
The research programme should establish a reproducible comparison between an MRI-only baseline and an MRI + FMISO PET fusion approach. Classification and segmentation must be evaluated separately, on comparable cohorts and using consistent ground-truth definitions. The web application should expose experiment metadata and reported metrics; it is not itself the source of scientific validity.
3.3 Non-goals for the initial release
•	Autonomous diagnosis, treatment recommendation or replacement of a qualified clinician.
•	An electronic health record (EHR), hospital information system or complete patient administration platform.
•	PACS integration or full DICOMweb interoperability in the MVP.
•	Guaranteed clinical-grade performance, regulatory clearance or hospital deployment.
•	Full 3D rendering, manual contour editing or advanced radiotherapy planning tools in the MVP.
•	Collecting direct patient identifiers such as name, address, phone number or hospital registration number.
04. Scope and release strategy
Features are grouped into an MVP, research extensions and a future enterprise roadmap. “MVP” means required for the project’s first usable end-to-end prototype; it does not mean clinically ready.
RELEASE	INCLUDED CAPABILITIES
MVP - core product	Authentication and role-based access; de-identified case creation; MRI upload; file validation; MRI inference integration; glioma presence and grade output where supported; tumour subregion segmentation; 2D slice viewer and overlay; results page; analysis history; PDF report; model/version traceability; basic audit events.
MVP - research	Experiment registry/metadata; MRI-only baseline result capture; comparison page structure; classification and segmentation metrics display; export of research comparison results. The MRI + PET side may remain unavailable until paired data and a validated model exist.
Research extensions	Paired MRI + PET processing and fusion inference; model comparison on a common test cohort; FRODO OOD indicators; EDL uncertainty outputs; unsupervised adversarial-input detection; expanded research analytics.
Future enterprise roadmap	Cloud/object storage deployment; scalable GPU worker pool; PACS/DICOMweb integration; advanced 3D viewer; manual segmentation correction; richer audit/compliance controls; multi-institution tenancy and operational monitoring.

SCOPE CONTROL
Do not delay the MRI-only baseline while waiting for paired PET data. Build the application so the multimodal mode can be activated later without misrepresenting its availability.

05. Users, roles and permissions
5.1 User personas
ROLE	PRIMARY NEEDS	TYPICAL TASKS
Doctor (primary)	Review imaging analysis efficiently and retrieve prior results.	Create/select a case; upload scans; run analysis; inspect overlays and classification; download report; revisit case history.
Researcher	Review experiments and assess model performance using appropriately de-identified data.	View research datasets/results; inspect model versions; compare MRI-only and MRI + PET experiments; export metrics and experiment summaries.
Administrator	Maintain users, access controls and system configuration.	Create/disable accounts; assign roles; manage settings; review audit events; monitor storage and job status.

5.2 Proposed permissions matrix
The following is the recommended starting permission model. Final permissions should be reviewed with the project mentor and implemented using role-based access control (RBAC).
CAPABILITY	DOCTOR	RESEARCHER	ADMIN
Create and manage cases	Yes	De-identified research cases only; subject to project policy	System support / administrative access
Upload imaging	Yes	Only if explicitly authorised	Not a routine task
Run AI analysis	Yes	Yes, in authorised research workflows	Not a routine task
View patient-linked results	Own/authorised cases	De-identified research data only	No routine clinical access
Download clinical-style reports	Yes	Research exports; permissions configurable	Not by default
View experiment comparisons	Read-only summary may be enabled	Yes	System-level visibility if needed
Manage users and roles	No	No	Yes
Manage system settings	Personal preferences only	Research preferences only	Yes
Review audit logs	No	Limited research events if authorised	Yes

ACCESS PRINCIPLE
Administrative authority should not automatically grant routine access to identifiable clinical information. The MVP will use de-identified case identifiers and avoid storing direct patient identifiers.

06. Application structure and navigation
The application should use a persistent navigation layout on desktop, with clear separation between clinical-style case work and research administration.
NAVIGATION AREA	PURPOSE	KEY CONTENT
Dashboard	Landing page and work queue.	New analysis action; recent cases; processing jobs; completed/failed analyses; quick links.
New Analysis	Start an imaging workflow.	Select/create case; select MRI-only or MRI + PET mode; upload; validation; submit analysis.
Cases / History	Find and reopen prior work.	Case list; filters; analysis records; status; modality; date; links to results and reports.
Analysis Results	Inspect one completed analysis.	Image viewer; modality information; glioma detection and grade; subregion segmentation; uncertainty/quality indicators; report.
Research Comparison	Compare evaluated experiments.	MRI-only vs MRI + PET; experiment metadata; classification and segmentation metrics; visual comparison; exports.
Settings	Configure user and application preferences.	Profile; security; report preferences; viewer preferences; model information; storage/retention policy display.
Administration	System administration for Admin role.	User/role management; system configuration; audit logs; storage/job health.

6.1 Dashboard recommendations
•	Prominent “New Analysis” action.
•	Recent analyses with case ID, analysis date, modality, status and “Open results” action.
•	Processing queue/status with clear failed-job messages.
•	Quick filters for MRI-only and MRI + PET cases.
•	Optional summary counts (total cases, completed analyses and pending jobs); avoid presenting these as clinical outcome statistics.
6.2 Results page recommendation
Use a results workspace with the image viewer as the dominant area, and a structured side panel for model outputs. At minimum, support axial slice navigation, original image display, segmentation overlay visibility and opacity, classification output and analysis metadata. Coronal/sagittal views and 3D rendering are future enhancements unless the selected viewer library makes them low-effort.
07. End-to-end user workflows
7.1 Doctor: create and analyse a case
1. Authenticate and open the Dashboard.
2. Choose New Analysis and create a de-identified patient/case record or select an existing case.
3. Select an analysis mode: MRI-only or MRI + FMISO PET. The multimodal mode is enabled only when its processing pipeline is deployed and validated.
4. Upload the required imaging files. The interface shows accepted formats, required sequences and upload progress once those are confirmed.
5. The system validates file readability, modality, sequence completeness, metadata, volume dimensions and any required image alignment.
6. The user reviews validation warnings and submits the analysis.
7. The backend creates a background job and shows status: Uploaded, Validating, Queued, Processing, Completed or Failed.
8. When complete, the doctor opens the Results page, reviews detection/grade, segmentation and overlays, and downloads a report.
9. The analysis is saved to case history with its input references, model version and output metadata.
7.2 Doctor: revisit a prior case
1. Open Cases / History.
2. Search or filter by de-identified case ID, date, modality or status.
3. Open the case and select a previous analysis record.
4. Review the stored result and, where retained, the original images and segmentation outputs.
5. Download the report or compare with a newer analysis record.
7.3 Researcher: compare experiments
1. Open Research Comparison.
2. Select the MRI-only baseline experiment and the MRI + PET fusion experiment.
3. Confirm that the experiments use compatible task definitions, ground truth and an appropriate common evaluation cohort.
4. Review classification metrics and segmentation metrics side by side, including per-class/per-subregion results.
5. Inspect confusion matrices and qualitative segmentation examples where available.
6. Export the comparison with experiment IDs, dataset version, model versions and evaluation date.
08. Functional requirements
Priority labels: MUST = required for the MVP or safe operation; SHOULD = strongly recommended where time allows; COULD = optional/future. Acceptance criteria describe observable completion conditions.
Authentication and access
ID	PRIORITY	AREA	REQUIREMENT	ACCEPTANCE CRITERIA
AUTH-01	MUST	Authentication	The system shall require an authenticated account for access to protected application areas.	Unauthenticated users cannot access case, result, report or admin pages.
AUTH-02	MUST	RBAC	The system shall enforce permissions based on Doctor, Researcher and Administrator roles.	Each protected action is allowed or denied according to the configured role matrix.

Case management
ID	PRIORITY	AREA	REQUIREMENT	ACCEPTANCE CRITERIA
CASE-01	MUST	Case creation	A Doctor shall be able to create a case using a de-identified case identifier.	A unique case ID is stored; direct patient identifiers are not required.
CASE-02	MUST	Case reuse	A Doctor shall be able to associate multiple analysis records with one case.	A case detail page lists its analyses chronologically.
CASE-03	SHOULD	Case search	Users shall be able to search and filter cases by permitted metadata.	Search works using case ID, date, modality and status within the user’s access scope.

Imaging upload and validation
ID	PRIORITY	AREA	REQUIREMENT	ACCEPTANCE CRITERIA
IMG-01	MUST	MRI upload	The system shall accept MRI uploads in the formats approved for the selected model pipeline.	Valid supported MRI input can be uploaded; unsupported or corrupt files are rejected with a useful message.
IMG-02	SHOULD	PET upload	The system should provide a PET upload path for MRI + FMISO PET cases.	PET upload is available only when the modality and fusion workflow are configured; incomplete paired uploads are flagged.
IMG-03	MUST	Mode selection	The user shall explicitly select MRI-only or MRI + PET analysis.	Each analysis record stores the selected modality mode and actual input modalities.
IMG-04	MUST	Validation	The system shall validate files before inference.	Validation reports modality/sequence issues, unreadable files, required metadata gaps and alignment requirements.
IMG-05	SHOULD	Upload resilience	The upload flow should handle large files with progress feedback and recoverable failures.	The user can see progress and receives a clear retry or failure state.

AI inference and model outputs
ID	PRIORITY	AREA	REQUIREMENT	ACCEPTANCE CRITERIA
AI-01	MUST	Background inference	The system shall execute inference as a background job.	Submission returns a job/analysis ID without waiting for model completion; status is queryable.
AI-02	MUST	Presence detection	The configured model pipeline shall return a glioma-present / no-glioma-detected output where supported by its training and validation.	The result page presents the output, model version and applicable limitations.
AI-03	MUST	Conditional grading	When glioma is detected, the configured grading model shall return a grade prediction for supported classes.	Grade output is shown only when the detection/grade pipeline returns a valid grade prediction.
AI-04	MUST	Subregion segmentation	The configured segmentation model shall produce the agreed tumour subregion masks.	Masks are saved against the analysis and can be visualised over the input image.
AI-05	MUST	Modality integrity	The system shall distinguish MRI-only outputs from MRI + PET outputs.	Results and reports state the actual modalities processed; no multimodal claim is shown for MRI-only inference.
AI-06	MUST	Model traceability	Each analysis shall record model identifier/version and relevant inference configuration.	The result and report show the model/version metadata available for that run.
AI-07	SHOULD	Uncertainty display	The system should display EDL-derived uncertainty/evidence outputs when validated and available.	The UI labels uncertainty separately from class probability or clinical certainty.
AI-08	SHOULD	OOD detection	The system should display FRODO OOD results when that component is integrated.	A supported OOD status and explanation are recorded; absence of the component is not shown as “in-distribution”.
AI-09	SHOULD	Adversarial detection	The system should display the unsupervised adversarial-input detector output when integrated.	The result is labelled as an experimental input-integrity signal, not a definitive security verdict.

Results and image viewer
ID	PRIORITY	AREA	REQUIREMENT	ACCEPTANCE CRITERIA
RES-01	MUST	Results workspace	The system shall provide a dedicated results view for each completed analysis.	The view shows case ID, analysis ID, modality mode, date, model version and available outputs.
RES-02	MUST	2D viewer	The results page shall support 2D image slice navigation.	The user can move through available slices and see the selected slice position.
RES-03	MUST	Segmentation overlay	The viewer shall display and hide predicted segmentation overlays.	Overlay visibility can be toggled without changing the underlying source image.
RES-04	SHOULD	Overlay opacity	The viewer should allow opacity adjustment for segmentation masks.	The user can adjust overlay opacity and restore a default value.
RES-05	SHOULD	Modality review	For multimodal cases, the results view should provide access to MRI and PET views and any validated fusion visualisation.	The user can identify which modality is shown and navigate between supported views.

History and records
ID	PRIORITY	AREA	REQUIREMENT	ACCEPTANCE CRITERIA
HIST-01	MUST	Analysis history	The system shall retain an analysis record linked to its case.	Completed and failed jobs appear in history with date, status and modality.
HIST-02	MUST	Reopen results	Authorised users shall be able to reopen a retained completed analysis.	Stored outputs and metadata are retrieved without rerunning inference.

Report generation
ID	PRIORITY	AREA	REQUIREMENT	ACCEPTANCE CRITERIA
REP-01	MUST	PDF report	The system shall generate a downloadable PDF report for a completed analysis.	The report contains the case/analysis identifiers, modality, date, model version and available outputs.
REP-02	SHOULD	Report figures	The report should include representative source/overlay images where technically available.	Figures correspond to the selected analysis and are legibly rendered.

Research comparison
ID	PRIORITY	AREA	REQUIREMENT	ACCEPTANCE CRITERIA
RESEARCH-01	MUST	Experiment registry	The system shall store experiment metadata for research comparisons.	Each experiment records task, dataset version, split, model version, modality and evaluation date.
RESEARCH-02	MUST	Side-by-side comparison	The Researcher shall be able to compare MRI-only and MRI + PET experiment results.	A comparison view displays the metrics for both experiments and flags missing or non-comparable results.
RESEARCH-03	MUST	Metric provenance	The system shall associate displayed metrics with the experiment and evaluation cohort that produced them.	Every exported comparison includes experiment IDs and evaluation metadata.
RESEARCH-04	SHOULD	Visual comparison	The research page should display confusion matrices and representative segmentation examples where available.	Visuals are linked to the correct experiment and test cases.

Settings
ID	PRIORITY	AREA	REQUIREMENT	ACCEPTANCE CRITERIA
SET-01	SHOULD	User preferences	Users should be able to configure supported profile and interface preferences.	Saved preferences persist and do not alter model inference.
SET-02	SHOULD	Viewer preferences	Users should be able to save default viewer preferences such as overlay visibility/opacity.	Preferences are restored on a subsequent session where supported.

Administration and audit
ID	PRIORITY	AREA	REQUIREMENT	ACCEPTANCE CRITERIA
ADMIN-01	MUST	User management	Administrators shall be able to create, disable and assign roles to user accounts.	Role changes are enforced at the next authorised access check.
ADMIN-02	SHOULD	Storage oversight	Administrators should be able to view storage usage and retention-policy settings.	Storage summary is visible; destructive deletion requires authorised action.

09. AI/ML and research requirements
9.1 Hierarchical classification
The intended classification workflow has two logical stages. The exact model topology (single multi-task model, cascaded classifiers or another design) is an AI-team decision; the product behaviour should remain as follows:
STAGE	EXPECTED BEHAVIOUR	UI OUTPUT
Stage 1: glioma presence	Determine whether the scan is classified as showing glioma or no glioma detected, within the model’s validated scope.	Glioma detected / No glioma detected / Inconclusive or analysis unavailable, as supported by model design.
Stage 2: grade	Run only when glioma is detected and a grade output is supported.	Predicted grade label and uncertainty/evidence information when available.

CLINICAL LANGUAGE
Use “No glioma detected by the model” rather than “Patient does not have glioma”. Use “predicted grade” rather than a definitive diagnosis. Provide an inconclusive/unsupported state where confidence, OOD or input quality does not support a reliable output.

9.2 Grade taxonomy - open decision
The team has confirmed grade prediction as the objective, but has not selected the grade classes. Candidate outputs could include individual grades or grouped labels. The final taxonomy must be determined from the dataset labels, pathology reference standard and research question. The PRD does not mandate a specific set of grades.
9.3 Tumour subregion segmentation - open decision
The team has confirmed subregion segmentation. A BraTS-style set of Whole Tumour (WT), Tumour Core (TC) and Enhancing Tumour (ET) is a candidate mapping for discussion only. The final labels must match the available annotation schema. FMISO PET hypoxia regions, if annotated, must be treated as a distinct target unless the research protocol explicitly defines how they relate to MRI tumour subregions.
9.4 Multimodal fusion
•	The product shall retain separate MRI-only and MRI + PET modes.
•	MRI-only inference must remain usable while the PET fusion model is under development.
•	The multimodal pipeline must verify that MRI and PET belong to the same de-identified case/timepoint and satisfy the model’s alignment and preprocessing requirements.
•	The fusion pipeline should validate spatial registration, voxel spacing, orientation, dimensions and missing modality handling before inference.
•	If PET is absent, invalid or incompatible, the system must not silently fall back to MRI while labelling the result as multimodal. It must either stop with an actionable message or explicitly run an MRI-only job after user confirmation.
9.5 Research components
COMPONENT	RESEARCH PURPOSE	PRODUCT INTEGRATION
FRODO OOD	Investigate whether an input is out of the training distribution.	Separate OOD status/indicator in results and research detail. Must be labelled experimental until evaluated.
Evidential Deep Learning (EDL)	Represent evidence and uncertainty in predictions.	Show uncertainty/evidence information separately from the predicted class and avoid implying clinical certainty.
Unsupervised adversarial detection	Investigate detection of potentially manipulated/adversarial inputs.	Show a distinct input-integrity signal; do not conflate it with OOD or predictive uncertainty.

9.6 Research comparison methodology
The comparison page should report results from controlled experiments rather than comparing unpaired or unrelated cases. At minimum, the research team should:
•	Use a common eligible evaluation cohort for MRI-only and MRI + PET comparison wherever paired data permits.
•	Use patient-level train/validation/test splits to prevent slices or scans from the same patient leaking across splits.
•	Use the same ground-truth definitions and compatible preprocessing when comparing modalities.
•	Record dataset version, cohort criteria, split definition, model version, training configuration and evaluation date.
•	Report class-level and subregion-level metrics, not only aggregate scores.
•	Report uncertainty and confidence intervals or appropriate statistical comparisons when feasible; do not claim improvement solely from a small raw percentage difference.
9.7 Proposed metrics
TASK	PROPOSED METRICS	NOTES
Glioma presence detection	Sensitivity/recall, specificity, precision, F1-score, AUROC, confusion matrix.	Report positive and negative class behaviour; do not rely on accuracy alone.
Grade classification	Accuracy, macro-F1, per-class precision/recall, confusion matrix, AUROC where suitable.	Use the final grade taxonomy and class support counts.
Subregion segmentation	Dice, IoU, HD95, per-region sensitivity/recall where appropriate.	Report ET/TC/WT only if those are the agreed labels; otherwise use the dataset’s subregion names.
Operational performance	Inference duration, preprocessing duration, failure rate and resource use.	Useful for product engineering; not a substitute for model accuracy.

10. Data and medical imaging requirements
10.1 Case identity and de-identification
•	Use a system-generated or project-approved de-identified case ID as the visible patient reference.
•	Do not require patient names, addresses, phone numbers or other direct identifiers in the MVP.
•	Before persistent storage, inspect uploaded DICOM metadata and other embedded metadata for identifying information; apply a defined de-identification process where needed.
•	Do not include raw patient identifiers or image metadata in application logs, analytics events or report filenames.
•	Where a source dataset contains a mapping between research IDs and identities, that mapping must remain outside this application and under the dataset owner’s controls.
10.2 MRI sequences
The required MRI sequences are unknown. T1, T1ce, T2 and FLAIR are examples to investigate with the AI team, not requirements confirmed by the project. The system must display the sequences actually detected and validate them against the selected model’s input specification. Missing required sequences must cause a clear validation failure or an explicitly supported alternative pipeline.
10.3 File formats
The current training-image format is unknown. NIfTI (.nii/.nii.gz) and DICOM (.dcm) are candidate formats for volumetric medical imaging workflows; PNG/JPG should be treated as supplementary previews only unless the AI team confirms that 2D image input is intended. Final upload formats must be chosen after inspecting the dataset files and preprocessing pipeline.
10.4 Storage model
STORAGE LAYER	WHAT IT STORES	DESIGN GUIDANCE
Relational database	Users, roles, cases, analysis/job records, model references, experiment metadata, report references and audit events.	Store metadata and file references; avoid storing large image volumes as database blobs.
Imaging/file storage	Original uploaded MRI/PET files, preprocessed volumes, segmentation masks and derived images.	Use a separate file/object storage layer. Local disk may be used for a prototype; storage backend remains configurable.
Report storage	Generated PDF reports and report metadata.	Link each report to case ID, analysis ID, generation date and report version.

10.5 Retention and deletion
Retention duration is not yet decided. The product must support a configurable retention policy, authorised deletion and a clear relationship between a case and its stored files. The team should not auto-delete research data until the project’s ethics, dataset licence, institutional policy and supervisor requirements are understood. Deletion workflows should account for original files, derived files, reports, database records and backups.
11. Reports and records
11.1 PDF report content
•	Report title and generation timestamp.
•	De-identified case ID and analysis ID.
•	Analysis mode and actual input modalities used (MRI-only or MRI + PET).
•	Input validation/preprocessing summary and any material warnings.
•	Glioma presence result and predicted grade when applicable.
•	Tumour subregion segmentation summary and quantitative measurements only where supported.
•	Representative image/segmentation overlays where available.
•	Uncertainty, OOD and adversarial-input indicators when those components were active.
•	Model name/version and relevant experiment identifier.
•	Limitations statement explaining that outputs are research/decision-support information and not a standalone diagnosis.
11.2 History record content
FIELD	PURPOSE
Case ID / Analysis ID	Stable identifiers for navigation and traceability.
Created / completed time	Establish when the analysis was submitted and completed.
Modality mode	Indicate MRI-only or MRI + PET and list the modalities actually processed.
Status	Uploaded, validating, queued, processing, completed or failed.
Model/version	Identify the model used for the run.
Summary outputs	Presence/grade result and segmentation availability; detailed result is opened from the record.
Report reference	Link to the generated report where available.

12. Security, privacy and auditability
The application handles sensitive medical imaging data even when the project uses de-identified research cases. Security and privacy controls should be designed into the MVP rather than added only during deployment.
•	Enforce server-side authorisation for every case, image, result, report and administrative action.
•	Use secure password handling and protected sessions; avoid storing credentials in client-side code.
•	Use encrypted transport (HTTPS) in any network-accessible deployment. Consider encryption at rest for file storage and backups.
•	Validate file type and size; do not trust filename extensions alone. Store uploads outside executable/public web directories.
•	Use least-privilege service accounts for backend, storage and inference components.
•	Log access and important actions such as login, case creation, upload, analysis start/completion, report download, role changes and deletion.
•	Keep audit logs free of image payloads, secrets and unnecessary personal data.
•	Provide backup and restore procedures appropriate to the prototype environment.
•	For any real-world or clinical deployment, obtain institutional, legal, ethics and regulatory review before using real patient data.
USE LIMITATION
The PRD describes a research prototype. It does not assert compliance with a particular medical-device regulation, privacy law or hospital security standard. Those obligations must be assessed for the actual jurisdiction and deployment context.

13. Technical architecture recommendation
The implementation stack and hosting environment remain undecided. The recommended architecture separates the web interface, application API, metadata database, imaging storage and AI inference service so that model and deployment choices can evolve independently.
LAYER	RESPONSIBILITY	DESIGN NOTES
Web frontend	Dashboard, upload workflow, case history, viewer, results, report actions and research comparison.	Browser-based; responsive desktop-first layout. Do not put model weights or secrets in the frontend.
Backend API	Authentication, role checks, cases, upload coordination, job submission, results retrieval, report generation and audit events.	Central enforcement point for permissions and workflow rules.
Metadata database	Users, roles, cases, analyses, jobs, experiment registry, model versions and file references.	Relational structure recommended; exact database product is open.
Imaging storage	Original and derived volumetric imaging files, masks and report PDFs.	Prototype can use local filesystem; abstract storage interface for later object storage.
Preprocessing service	Format parsing, modality/sequence validation, orientation/spacing handling, registration/resampling when required.	Must follow model-specific preprocessing; preserve provenance and avoid silent transformations.
AI inference worker	Runs detection, grade classification, segmentation and optional research components.	Separate asynchronous worker/service; may use local GPU initially if available.
Job/status service	Tracks queued, running, completed and failed inference jobs.	Use queue/worker pattern or equivalent; support retry rules and error details.
Report service	Builds PDF report from stored analysis outputs and metadata.	Reports must be traceable to the exact analysis/model version.

13.1 Deployment recommendation
Start with a modular deployment that can run on a local GPU workstation or a designated project server. The team has not confirmed whether a dedicated GPU machine is available, so the PRD does not lock the deployment to local or cloud hosting. The inference service should expose a stable API so that a cloud GPU worker can replace or supplement local inference later.
13.2 Asynchronous processing
Large volumetric uploads and AI inference should not block a browser request until completion. The backend should create an analysis/job ID, queue processing, provide progress/status updates and persist the final result or failure reason. The frontend should be able to refresh or revisit a job status without losing the case context.
14. Non-functional requirements
AREA	REQUIREMENT / TARGET DIRECTION	VALIDATION APPROACH
Usability	A doctor can complete the core create-case, upload, run, review and report workflow without technical intervention.	Task-based walkthrough with representative users; record completion issues.
Performance	Upload and inference are asynchronous; the UI remains responsive and clearly communicates job state.	Measure upload throughput, preprocessing time, inference time and UI responsiveness on project hardware.
Reliability	Failed uploads and inference jobs produce actionable errors; completed results remain linked to their case.	Test corrupt files, interrupted uploads, worker failure and job retry behaviour.
Scalability	Storage and inference can be expanded independently of the UI/API.	Demonstrate replaceable storage and inference service boundaries.
Security	RBAC, protected sessions, upload validation and audit events are enforced server-side.	Permission tests, upload-security tests and audit review.
Privacy	Only de-identified case data is used in the prototype; metadata and logs are checked for identifiers.	Review test files, reports, filenames, database rows and logs.
Traceability	Every output is tied to a case, analysis ID, actual modalities, model version and experiment metadata.	Trace a result from UI to stored source record and report.
Maintainability	AI modules and modality pipelines are replaceable without rebuilding the main application.	Integration tests using mock inference service and versioned API contracts.
Interoperability	Imaging format parsing and model preprocessing are isolated behind defined interfaces.	Test with the selected dataset formats and preserve modality metadata.
Accessibility	Use readable typography, keyboard-accessible controls and clear status/error labels.	Basic accessibility review and keyboard navigation test.

Numeric performance thresholds (maximum upload size, target inference latency, supported concurrent users and storage capacity) should be set after the team measures the actual dataset and available hardware. These thresholds are intentionally left open rather than guessed.
15. Acceptance and validation plan
15.1 MVP end-to-end acceptance
1. A Doctor can authenticate and create a de-identified case.
2. A valid MRI file in the selected supported format can be uploaded and linked to the case.
3. The system validates the image and reports missing/unsupported inputs clearly.
4. The user can submit an MRI-only analysis and obtain a job status.
5. When the configured model is integrated, a completed job displays glioma presence output; grade is displayed only when applicable and supported.
6. The segmentation output can be overlaid on a navigable 2D image slice.
7. The completed analysis appears in history and can be reopened.
8. A PDF report can be generated and downloaded with correct case, modality and model metadata.
9. The Researcher can inspect stored experiment results and the comparison page clearly marks MRI + PET results as unavailable until a validated fusion experiment exists.
10. Role permissions are tested for Doctor, Researcher and Administrator.
11. Audit events are created for the defined security-relevant actions.
15.2 Research comparison acceptance
•	Each experiment has an identifier, dataset version, split/cohort definition, modality, model version and evaluation date.
•	The comparison view identifies whether experiments are comparable and warns when cohorts or ground truth differ.
•	Metrics are displayed with labels, denominators/class support where available and provenance.
•	No MRI + PET performance claim is displayed until paired multimodal evaluation data and outputs are available.
•	Exports include enough metadata to reproduce or audit the comparison.
15.3 Test data
Use authorised de-identified sample data for functional testing. Include valid cases, missing sequences, unsupported file types, corrupted files, unpaired MRI/PET cases, failed model jobs and cases with no glioma label where the dataset supports them. Do not use direct patient identifiers in test fixtures.
16. Risks, assumptions and dependencies
RISK / DEPENDENCY	IMPACT	MITIGATION / RESPONSE
No paired MRI + FMISO PET dataset currently confirmed.	Cannot train/evaluate fusion model or prove multimodal improvement.	Prioritise paired-data sourcing and supervisor review; keep MRI baseline as a standalone deliverable; label fusion as gated.
Grade labels or taxonomy not selected.	Classification design, dataset choice and metrics remain uncertain.	Agree grade taxonomy with supervisor and dataset annotation reference before final model requirements.
Subregion labels not selected.	Segmentation target may not match available masks.	Inspect dataset annotation schema; finalise target definitions and any mapping before training.
MRI sequence requirements unknown.	Upload validation and model input contract cannot be finalised.	Inspect training dataset and model preprocessing; document required and optional sequences.
Image format unknown.	Upload pipeline and viewer integration may need rework.	Inspect real data files; select canonical processing format and preserve source files.
Dedicated GPU availability unknown.	Inference latency and deployment approach are uncertain.	Inventory hardware; benchmark with representative volumes; keep inference service deployment-agnostic.
Potential data leakage in research splits.	Performance claims may be inflated and paper conclusions weakened.	Use patient-level splits and record dataset split provenance.
Research methods may not be ready for product integration.	MVP schedule may slip if OOD/EDL/adversarial components block core inference.	Keep components modular and gate them behind feature availability.
Large image storage requirements.	Disk capacity, backup and performance constraints.	Store image files outside the metadata database; measure real file sizes; define retention and backup plan.
Clinical use could be inferred from presentation.	Users may over-trust model outputs.	Use research/decision-support wording, limitation statements and non-diagnostic language.

16.1 Working assumptions
•	The first release is a research prototype for project demonstration and paper development.
•	The Doctor role is the primary user; Researcher and Administrator roles are included in the initial product model.
•	Case records use de-identified identifiers only.
•	MRI-only analysis is the first practical model path because current data availability is MRI-only.
•	MRI + PET upload and inference are planned, but fusion activation is dependent on paired data and validated models.
•	The initial viewer is 2D with slice navigation and segmentation overlays; advanced 3D features are later scope.
•	The research comparison feature is required and should display side-by-side evaluated experiment metrics.
17. Open decisions register
The following items remain unresolved. They should be tracked as project decisions rather than silently assumed during implementation.
ID	OPEN DECISION	WHY IT MATTERS	OWNER / NEXT ACTION
OD-01	Grade taxonomy and reference standard.	Defines classification labels and evaluation.	AI/research team + mentor: confirm dataset labels and grade grouping.
OD-02	Exact tumour subregion labels.	Defines segmentation outputs and metrics.	AI/research team: inspect mask annotations and confirm target classes.
OD-03	MRI sequences required.	Determines upload validation and model input contract.	AI team: inspect dataset and preprocessing code.
OD-04	Canonical input file format(s).	Determines parsing, upload and viewer implementation.	AI/backend team: inspect actual training files; choose supported formats.
OD-05	Paired MRI + FMISO PET dataset access.	Required for multimodal fusion and fair comparison.	Project mentor/research lead: identify an eligible paired dataset and access conditions.
OD-06	PET alignment and preprocessing method.	Required for meaningful multimodal fusion.	AI team: define registration, resampling and quality checks.
OD-07	Dedicated GPU and hosting environment.	Affects inference operations, latency and deployment.	Team: inventory available hardware and expected access.
OD-08	Model architecture and inference API.	Defines the frontend/backend integration contract.	AI + backend team: define input/output schema and versioning.
OD-09	Retention period and backup policy.	Affects storage costs and research data governance.	Mentor/team: align with institution, dataset licence and ethics requirements.
OD-10	Final permission details.	Determines which users can upload, run and access case records.	Team/mentor: approve proposed RBAC matrix.
OD-11	Target deployment environment.	Determines network access, security and operations.	Team: choose local workstation, project server or cloud after hardware review.
OD-12	Numeric performance and file-size targets.	Needed for non-functional acceptance testing.	Backend/AI team: benchmark representative volumes and define measurable targets.

IMPORTANT GATING DECISIONS
OD-01 through OD-06 are the main research gates. OD-07 and OD-11 are the main infrastructure gates. The team can begin product design and MRI-only application development while these are resolved, but should not freeze the multimodal model contract prematurely.

18. Delivery roadmap
The sequence below is a recommended delivery order, not a calendar estimate. Dates and owners should be assigned by the team after workload and semester milestones are known.
PHASE	FOCUS	EXIT CRITERIA
0. Research and interface definition	Confirm grade taxonomy, segmentation labels, MRI sequences, file format, model I/O and data governance. Create wireframes for core pages.	Dataset and model input/output contracts documented; MVP screen flow approved.
1. Product foundation	Set up frontend/backend structure, authentication, roles, case management, database and file storage.	User can log in, create a de-identified case and retrieve it according to role.
2. MRI-only workflow	Implement MRI upload, validation, preprocessing integration, asynchronous job handling and baseline model inference.	Valid MRI case can complete a baseline analysis and store results/metadata.
3. Results and reporting	Build 2D viewer, overlays, classification/segmentation panels, history and PDF report.	Doctor can review, reopen and download a completed analysis.
4. Research workspace	Build experiment registry and side-by-side comparison view; capture evaluation metrics.	Researcher can inspect MRI-only metrics and the comparison view flags unavailable fusion results.
5. Multimodal and research extensions	Obtain paired PET data; implement registration/fusion model; add FRODO OOD, EDL and adversarial detection as validated modules.	Comparable MRI vs MRI + PET evaluation is available with traceable experiments, if data and model validation permit.
6. Hardening and demonstration	Test permissions, uploads, failure recovery, storage, security, report consistency and usability.	MVP acceptance checklist passes; known limitations and future work are documented.


 Appendix A. Glossary and terminology
TERM	MEANING IN THIS PRD
MRI	Magnetic resonance imaging; the structural imaging modality in the project.
FMISO PET	PET imaging using FMISO, intended here to provide information related to tumour hypoxia.
Multimodal / fusion	An analysis path that uses both MRI and FMISO PET inputs.
MRI-only baseline	A model experiment that uses MRI input without PET.
Glioma presence detection	First classification stage: predict glioma detected or no glioma detected within the model’s validated scope.
Grade classification	Second classification stage: predict a grade only when glioma is detected and the grade model supports the case.
Tumour subregion segmentation	Pixel/voxel-level delineation of agreed tumour regions; final class definitions remain open.
EDL	Evidential Deep Learning; a research method intended to represent predictive evidence/uncertainty.
OOD	Out-of-distribution detection; identify inputs that differ from the training distribution.
Adversarial-input detection	The project’s proposed unsupervised method for identifying potentially manipulated or adversarial inputs.
RBAC	Role-based access control; permissions are determined by user role.
PACS	Picture Archiving and Communication System; a future interoperability consideration, not MVP scope.
Ground truth	Reference labels/annotations used to train or evaluate the model.
Patient-level split	A dataset split where all data from one patient is kept within a single train/validation/test partition.

Appendix B. Requirement priority definitions
PRIORITY	DEFINITION	HOW TO APPLY
MUST	Required for the MVP, core workflow, research traceability or safe operation.	A release is not accepted if a MUST requirement is missing, unless a documented exception is approved.
SHOULD	Strongly recommended; important quality or usability enhancement but may be deferred with a reason.	Include where feasible; record any deferral and its impact.
COULD	Optional or future enhancement.	Do not allow COULD items to displace core MVP delivery.
OPEN DECISION	Not yet agreed or dependent on evidence, data or mentor approval.	Do not implement as a fixed requirement until the decision is recorded.

Document basis and limitations
This PRD is based on the one-page project introduction slide supplied by the team and the team’s follow-up requirement clarifications in this conversation. The source slide states that MRI provides structural information, FMISO PET provides tumour-hypoxia information, and the project aims to combine them to improve glioma-region identification and segmentation compared with MRI alone. All product workflows, roles, permissions, interface modules, acceptance criteria and architecture recommendations beyond those points are drafted requirements or recommendations for team review.
No specific dataset, grade taxonomy, tumour subregion annotation schema, MRI sequence list, file format, model architecture, hosting environment, regulatory status or numerical performance target has been confirmed in the source material. These remain open decisions as listed in Section 17.
NEXT REVIEW
Review Sections 08–10 and 17 with the AI/research team first. Review Sections 05–07 and 13–15 with the frontend/backend team. Once open decisions are resolved, issue a revised baseline version and update the requirement IDs only where necessary.

