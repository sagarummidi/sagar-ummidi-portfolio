# Portfolio Rebuild — Daylight Industrial Monograph

## Purpose

Build a distinctive, evidence-led engineering portfolio that presents Sagar as an emerging cross-domain engineer and builder—not as a generic student template or a collection of technology badges.

The portfolio must communicate curiosity, range, technical initiative, and credible execution. It should help recruiters, collaborators, and opportunity reviewers understand what was built, why it matters, what the author's role was, what is verified, and what remains experimental.

## Chosen working art direction

**Daylight Industrial Monograph** is the working direction for implementation because it gives technical work a warm, tactile, editorial identity without relying on generic neon/glassmorphism effects.

- Visual references: Teenage Engineering product restraint, Pentagram editorial systems, light archival/documentation layouts.
- Palette: warm ceramic / paper backgrounds, charcoal typography, restrained burnt-orange accent `#A32B0B`.
- Type direction: Instrument Serif for expressive editorial moments; JetBrains Mono for metadata, labels, and technical details. Use robust system fallbacks.
- Visual language: precise grids, strong typography, generous whitespace, subtle rules, material-like neutral surfaces, and original project-specific diagrams.
- Avoid: generic AI gradients, glowing neon, excessive blur, decorative motion without meaning, fake product screenshots, and over-designed dashboard cards.

The other two directions remain documented alternatives in the three-board PDF; this branch intentionally develops only the selected working direction.

## Content inventory — all nine projects must remain distinct

1. **Meta AI App Builder** — AI application-building project. Describe only verified capabilities and actual submitted work.
2. **NVIDIA × Nebius AI App Builder** — private project. Do not expose private implementation details or imply public source availability.
3. **NASA Space Apps — SPHEREx Explorer** — student-built public-facing tool / independent exploration of public observations. Explicitly state it is not an official NASA finding or NASA-endorsed scientific result.
4. **Thodu Child Safety** — missing-children / child-safety project. Use verified repository details only; avoid unsupported impact claims.
5. **PocketPal / Needle 3 Android Offline AI** — private, in-progress mobile offline-AI work. Mark as in progress; do not imply release or completed benchmark results.
6. **Arduino Remote-Controlled Wheelchair** — prototype. Do not imply medical-device certification, clinical suitability, or production readiness.
7. **C Quiz Game** — completed project.
8. **Mining Lorry Safety** — concept. Clearly label it as a concept, not a deployed system.
9. **AC Bulb Brightness Controller** — electronics / control project. Use verified implementation details only.

Every project must have its own title, summary, status, category, and individual visual treatment. Do not merge Meta and NVIDIA projects. Do not hide projects behind a catch-all count or omit them from mobile.

## Required experience

- Responsive desktop and mobile compositions; explicitly validate at 375px viewport width.
- No horizontal overflow at 375px.
- Clear first-screen identity, concise positioning statement, and direct paths into project work.
- A project archive where all nine projects are individually discoverable.
- Individual case-study pages or clearly structured case-study sections with: context, problem, approach, personal contribution, tools, evidence, limitations, and current status.
- About / education / capabilities / certifications / contact sections.
- Light/dark mode, with accessible contrast and a considered dark palette—not an automatic inversion that harms hierarchy.
- Semantic HTML, keyboard navigation, visible focus, reduced-motion support, descriptive links, and accessible labels.
- Fast loading, restrained JavaScript, optimized assets, and no unnecessary runtime dependencies.
- Useful metadata, social preview, and search-engine basics.

## Truth and evidence rules

- Never invent screenshots, awards, rankings, user counts, impact metrics, partnerships, endorsements, or project capabilities.
- Prefer genuine project screenshots, repository evidence, and actual hardware photos.
- If genuine media is unavailable, use original diagrams clearly presented as explanatory illustrations—not as screenshots or proof of a working interface.
- Label private, in-progress, prototype, concept, and completed work accurately.
- Do not imply NASA endorsement or official scientific findings.
- Do not claim the wheelchair is certified or the mining safety concept is deployed.
- Do not expose secrets, credentials, private source code, or private project details.

## Implementation workflow

1. Audit the actual project repositories and available media; create an evidence ledger for each of the nine projects.
2. Confirm factual copy and media provenance before using them.
3. Implement the selected art direction in this isolated branch only.
4. Build desktop and 375px mobile layouts, preserving all nine project entries.
5. Run responsive, accessibility, performance, link, and content-integrity checks.
6. Produce a review preview and request approval before any merge or live deployment.

## Scope and release boundary

- This branch is isolated from `main`.
- Do not merge, publish, or alter the existing GitHub Pages site without explicit approval.
- Do not replace or delete the existing experimental branches or draft pull request as part of this work.
- Do not trigger a production deployment.
