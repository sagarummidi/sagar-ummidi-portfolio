# Sagar Ummidi — Portfolio

A responsive, evidence-led engineering portfolio built with semantic HTML, CSS and vanilla JavaScript.

## Current review branch

The Daylight Industrial Monograph redesign is being developed on `portfolio/daylight-industrial-monograph` and reviewed in [draft PR #3](https://github.com/sagarummidi/sagar-ummidi-portfolio/pull/3).

The redesign has **not** been merged to `main`. The existing GitHub Pages site remains unchanged until the owner explicitly approves a merge.

## Preview

For a local preview, open `index.html` in a modern browser. The site has no build step or package installation requirement. Google Fonts are optional; system fallbacks are included.

## Design and implementation

- Editorial, mobile-first layout with warm paper, charcoal and restrained clay accents
- Responsive project index and separate evidence-led case studies
- Light/dark theme toggle on the home page
- Semantic HTML, keyboard-visible focus, skip link and reduced-motion support
- Responsive layouts checked at 375px, 390px, 768px and 1440px
- Inline JavaScript syntax validation
- No framework, external runtime or package installation required

## Project evidence policy

Project descriptions distinguish public work, private work, submissions, prototypes and concepts. Repository documentation is not treated as proof of deployment or production readiness. The case studies identify known limitations and evidence still needed. No awards, measured impact, production deployments or team contributions are invented.

See [PROJECT_EVIDENCE_AUDIT.md](PROJECT_EVIDENCE_AUDIT.md) for the source-review record and publication boundaries.

## Validation

The latest documented review head, `da84582951006c009eeeec37efcdf24f569e0ee2`, passed GitHub Actions [Portfolio static checks — run #68](https://github.com/sagarummidi/sagar-ummidi-portfolio/actions/runs/46331311364).

The successful workflow validated HTML structure and portfolio content, completed Chromium responsive browser checks and screenshot capture, and checked inline JavaScript syntax. Browser checks cover the homepage and case studies at 375px, 390px, 768px and 1440px; the narrow-screen checks include keyboard skip-link and theme-toggle behavior.

This README update is a documentation-only change made after that successful run. Run the workflow again on the updated head before treating the branch as fully revalidated.
