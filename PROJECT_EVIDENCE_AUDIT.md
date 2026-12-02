# Portfolio Content Evidence Audit

This audit records what was checked before writing public-facing portfolio copy. It is intentionally conservative: a repository README is evidence of documented intent and architecture, not independent proof that every feature is deployed or production-ready.

## Repository evidence reviewed

### 1. Meta AI App Builder
- Source reviewed: `sagarummidi/meta-ai-app-builder-v2` README on `main`.
- Documented stack: Next.js 16.4.4, React 19.2.8, TypeScript 5.9.3, Tailwind CSS v4, Sandpack, JSZip.
- Documented capabilities: staged multi-file generation with Meta Muse Spark 1.3; truncation recovery; client-side Sandpack preview; natural-language workspace edits; TypeScript compiler-guided syntax repair; project save and ZIP export.
- Portfolio wording: describes these as documented project capabilities, not independently benchmarked performance.
- README reports 280 passing automated tests using offline deterministic mocks, a clean TypeScript check and zero ESLint warnings; treat these as repository-reported test results, not independently rerun results in this portfolio audit.
- Additional source inspected: `package.json`, `src/app/api/generate/route.ts`, `src/app/api/edit/route.ts`, `src/app/api/agent/route.ts`, `src/lib/agent/diagnostics.ts`, `src/lib/jsonRecovery.ts`, and `docs/SUBMISSION.md`.
- Source-level implementation evidence: generation route includes resumable job lookup/locking, prompt-length checks and rate-limit enforcement; edit route validates instructions/current files and routes edit requests; agent route delegates to the repair handler; diagnostics use TypeScript `getSyntacticDiagnostics`. The diagnostics implementation explicitly checks syntax/grammar only, not semantic type errors, module resolution or runtime behavior.
- `package.json` exposes `npm test`, `npx tsc --noEmit` (as documented), `npm run lint`, and `npm run build`; this audit inspected their configuration/source but did not execute the Meta repository's test suite or production build.
- README explicitly says end-to-end generation and repair against the live Meta API have not been executed. A valid API key and endpoint availability are required for live inference; do not imply live model connectivity was demonstrated.
- README's screenshots section gives suggested screenshot filenames and its demo-video link is a placeholder. No authentic product screenshots or demo recording were verified from that README.
- Link: https://github.com/sagarummidi/meta-ai-app-builder-v2

### 2. NVIDIA × Nebius AI App Builder
- Source reviewed: `sagarummidi/Ai-App--Bulider` README on `main`.
- README is still the unmodified Next.js starter template and does not substantiate detailed product features.
- Portfolio wording stays high-level and marks the work private. Do not infer that this is the same codebase as Meta AI App Builder.
- Link intentionally withheld from public card while repository visibility/details are private or unclear.

### 3. NASA Space Apps — SPHEREx Explorer
- Public project verified: https://25a31a04g7.github.io/spherex-project/
- Canonical public source repository verified: https://github.com/25A31A04G7/spherex-project (default branch `main`; public JavaScript repository).
- The live page and source were inspected. The project is an independent student analysis of public SPHEREx Level 2 observations along the predicted path of 3I/ATLAS; it explicitly reports no confirmed detection and is not a NASA/Caltech finding or endorsement.
- Verified web stack: static HTML/CSS/vanilla JavaScript. `js/app.js` loads the committed `data/observations.json`; `js/catalogue-explorer.js` implements epoch and detector filters, text search, pagination and a metadata modal. The page identifies 259 catalogue records across six detectors.
- Verified repository assets include `site/data/obscore_3I_Atlas.vot` (ObsCore VOTable), `site/data/observations.json`, prepared cutout/diagnostic images and PSF arrays. The repository scripts use Astropy tables/FITS/WCS, NumPy, Matplotlib and SciPy for catalogue inspection, coordinate projection, flag diagnostics and PSF comparisons.
- `data_scripts/test_sia_search.py` contains an Astroquery SIA2 query against historical `spherex_qr2`; `inspect_3i_atlas_table.py` and `select_observations.py` read the local VOTable. Do not describe the published site as a live archive API or imply every browser result is fetched from NASA in real time.
- Two featured D3 observations: `2025W31_2A_0156_1` (2025-08-01) and `2025W50_2A_0741_1` (2025-12-14). The page reports `FINAST = 0` for both; the December 13-pixel aperture has six outlier flags and one persistence flag, so the close positional peak is not treated as a confirmed detection.
- Scientific limitations: detailed comparison focuses on D3, uses prepared outputs, and does not establish a comet detection. Some scripts reference raw FITS files that are not present in the public repository tree; do not claim those full raw frames are bundled.
- Current data-release caveat: the current IRSA guide says DR1 and QR3 supersede QR2 and recommends DR1/QR3 for new work. Describe the QR2-vs-QR3 analysis as historical calibration benchmarking, not as a current recommendation to use QR2.
- Portfolio wording now describes the verified implementation and evidence while retaining the explicit no-detection caveat. Individual/team contribution details and the precise NASA Space Apps challenge context still need confirmation before claiming them.
- Official archive guide: https://irsa.ipac.caltech.edu/spherex-archive-documentation/spherex-data-access/

### 4. Thodu Child Safety
- Canonical public repository found: https://github.com/25A31A04G7/thodu-child-safety. (the final period is part of the repository name). The earlier path without the period was the wrong URL.
- Source inspected: `src/App.tsx`, `src/services/storageService.ts`, `src/services/imageUtils.ts`, `src/data/booths.ts`, parent/finder/status views, police login and police console, and bilingual language context.
- Verified interface scope: Telugu/English React + TypeScript front-end; parent missing-child report flow; finder report flow with photo upload and ghat/nearest-booth selection; case-ID status lookup; static booth/ghat data and map/directions UI; emergency/privacy modals; police console screens for missing cases, match review, handover and audit views.
- Implementation package manifest lists React 19, TypeScript, Vite, Tailwind CSS v4 and related UI dependencies. Do not claim the package manifest proves deployment or runtime testing.
- Critical prototype limitation: `storageService.ts` persists missing cases, found entries, matches and audit logs in browser `localStorage`; it seeds fictional demo cases and a sample 94% match. `PoliceLoginView.tsx` accepts hard-coded demo credentials (`booth01 / demo123`). The source does not establish secure production authentication, shared server-side persistence, a live police integration or a real AI matching engine.
- `imageUtils.ts` explicitly generates synthetic SVG child avatars for demo use; do not present these as real child photographs.
- Keep the project labelled as a front-end prototype. Do not describe it as a deployed child-safety service or claim that its matching, privacy, police handover or offline queue functions have been validated in real operations.
- Remaining proof: user's precise personal contribution and team roles, genuine screenshots, event/submission context, and evidence of any separate backend or deployment if one exists.

### 5. PocketPal / Needle 3 Android Offline AI
- Source reviewed: `sagarummidi/needle3-android-offline` README on `main`.
- Documented Android 16 / ARM64 project with two flavors: offline (no Android INTERNET permission) and localBridge (optional Qwen chat client connecting to a local llama.cpp server).
- README documents loopback-only HTTP hosts, no exposed listener, separate deterministic tool policy, and explicit user approval for supported local actions.
- Important limitation: CI build success is not proof of device install or live local-server connectivity.
- Mark as private / in progress in the portfolio.
- Link: https://github.com/sagarummidi/needle3-android-offline

### 6. Arduino Remote-Controlled Wheelchair
- User-described as an Arduino remote-controlled wheelchair prototype.
- No source repository, circuit diagram, photos, build log, component list, control-link details or test results reviewed in this audit.
- The case study now states only the user-described prototype scope. Do not infer controller, motor driver, wireless protocol, completed functionality or measured performance.
- Keep as a prototype. Do not claim certification, clinical suitability, safety validation or production readiness.
- Obtain genuine hardware photos and a verified component/control description before expanding the case study.

### 7. C Quiz Game
- Source reviewed: the actual `.c` file in `sagarummidi/Quiz-App-Multiple-choice-questions-with-score-tracking` on `main`.
- The source defines a `Question` structure, stores three multiple-choice questions, prints four options, accepts A/B/C/D input, normalizes lowercase input with `toupper`, tracks correct answers and prints the final score.
- This verifies the C console implementation and score-tracking description used on the portfolio card.
- Link: https://github.com/sagarummidi/Quiz-App-Multiple-choice-questions-with-score-tracking

### 8. Mining Lorry Safety
- User-described as a concept focused on distance monitoring and operational awareness around mining-lorry operations.
- No repository, sensor details, distance thresholds, alert logic, diagram, photos or technical notes reviewed in this audit.
- The case study now uses that high-level intent but does not claim a specific sensing method, hardware implementation or safety performance.
- Keep explicitly labelled as a concept, not a deployed or validated safety system.

### 9. AC Bulb Brightness Controller
- User-described as an AC-powered bulb brightness-control project with adjustable brightness.
- No repository, circuit diagram, component ratings, photos, build log or test results reviewed in this audit.
- The case study now states only the adjustable-brightness intent. Do not infer phase-angle control, triac/dimmer topology, microcontroller use or any specific circuit.
- Keep description high-level until circuit topology, control method, isolation/enclosure and mains-safety precautions are verified.

## Required evidence before detailed case studies
- Real screenshots or device photographs with permission to publish.
- The user's exact role and team contributions for collaborative work.
- Correct project links and repository visibility.
- Hardware diagrams / components / control approach for physical projects.
- Data sources and provenance for SPHEREx.
- Exact completion, submission and deployment status for each project.
- No invented awards, outcomes, user counts, performance metrics or endorsements.

## Publication boundary
This audit and the current design implementation are on `portfolio/daylight-industrial-monograph`. Do not merge to `main`, alter GitHub Pages, or publish a live replacement without explicit user approval.
