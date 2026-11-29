# Portfolio Content Evidence Audit

This audit records what was checked before writing public-facing portfolio copy. It is intentionally conservative: a repository README is evidence of documented intent and architecture, not independent proof that every feature is deployed or production-ready.

## Repository evidence reviewed

### 1. Meta AI App Builder
- Source reviewed: `sagarummidi/meta-ai-app-builder-v2` README on `main`.
- Documented stack: Next.js 16.4.4, React 19.2.8, TypeScript 5.9.3, Tailwind CSS v4, Sandpack, JSZip.
- Documented capabilities: staged multi-file generation with Meta Muse Spark 1.3; truncation recovery; client-side Sandpack preview; natural-language workspace edits; TypeScript compiler-guided syntax repair; project save and ZIP export.
- Portfolio wording: describes these as documented project capabilities, not independently benchmarked performance.
- Link: https://github.com/sagarummidi/meta-ai-app-builder-v2

### 2. NVIDIA × Nebius AI App Builder
- Source reviewed: `sagarummidi/Ai-App--Bulider` README on `main`.
- README is still the unmodified Next.js starter template and does not substantiate detailed product features.
- Portfolio wording stays high-level and marks the work private. Do not infer that this is the same codebase as Meta AI App Builder.
- Link intentionally withheld from public card while repository visibility/details are private or unclear.

### 3. NASA Space Apps — SPHEREx Explorer
- Existing portfolio source links to the public project: https://25a31a04g7.github.io/spherex-project/
- The project is described as a student-built public-facing exploration tool, not an official NASA finding or endorsement.
- README content was not retrievable in this audit. Verify actual screens, data provenance, challenge description and team contribution before writing a detailed case study.

### 4. Thodu Child Safety
- Existing portfolio source links to the project repository: https://github.com/25A31A04G7/thodu-child-safety
- The previously supplied repository path `25A31A04G7/thodu-child-safety` returned 404 through the GitHub repository API, and an owner-scoped repository search did not find a match. The portfolio therefore keeps the project description high-level and withholds the link until the canonical repository URL is confirmed.
- Keep the description at the high-level missing-child support / community-safety problem framing until verified.

### 5. PocketPal / Needle 3 Android Offline AI
- Source reviewed: `sagarummidi/needle3-android-offline` README on `main`.
- Documented Android 16 / ARM64 project with two flavors: offline (no Android INTERNET permission) and localBridge (optional Qwen chat client connecting to a local llama.cpp server).
- README documents loopback-only HTTP hosts, no exposed listener, separate deterministic tool policy, and explicit user approval for supported local actions.
- Important limitation: CI build success is not proof of device install or live local-server connectivity.
- Mark as private / in progress in the portfolio.
- Link: https://github.com/sagarummidi/needle3-android-offline

### 6. Arduino Remote-Controlled Wheelchair
- No source repository, circuit diagram, photos, or build log reviewed in this audit.
- Keep as a prototype. Do not claim certification, clinical suitability, safety validation or production readiness.
- Obtain real hardware photos and a verified component/control description before building a case study.

### 7. C Quiz Game
- Source reviewed: the actual `.c` file in `sagarummidi/Quiz-App-Multiple-choice-questions-with-score-tracking` on `main`.
- The source defines a `Question` structure, stores three multiple-choice questions, prints four options, accepts A/B/C/D input, normalizes lowercase input with `toupper`, tracks correct answers and prints the final score.
- This verifies the C console implementation and score-tracking description used on the portfolio card.
- Link: https://github.com/sagarummidi/Quiz-App-Multiple-choice-questions-with-score-tracking

### 8. Mining Lorry Safety
- No repository, diagram, photos, or technical notes reviewed in this audit.
- Keep explicitly labelled as a concept, not a deployed safety system.

### 9. AC Bulb Brightness Controller
- No repository, circuit diagram, photos, or build log reviewed in this audit.
- Keep description high-level until circuit topology, control method and safety precautions are verified.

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
