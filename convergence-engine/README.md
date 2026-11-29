# Convergence — experimental portfolio

This directory contains the unified portfolio candidate. The existing GitHub Pages site on the default branch remains untouched; promotion is deliberately separate from this review branch.

## Experience

The portfolio combines a cinematic-feeling, animated field with a practical, accessible portfolio:

- A dark editorial hero with a restrained animated field and direct entry into selected work.
- Four interactive dimensions: AI & software, Space, Engineering, and Creative.
- Each dimension changes the field motif, marks the selected control, filters the matching projects, and scrolls to the work section.
- Eleven grounded project entries, with project-context dialogs and direct links only where the public destination is verified.
- About, skills, principles, and contact sections remain ordinary page content with standard navigation.
- The experience does not require WebGL or a 3D runtime. The canvas is decorative; all navigation, project content, and actions remain in semantic HTML.
- No audio is shipped in this candidate. This avoids presenting the earlier synthesized test tone as finished sound design.

## Accessibility and responsive behavior

- Skip link, semantic landmarks, visible keyboard focus, standard anchor navigation, and reduced-motion support.
- Project filters expose their pressed state and update an `aria-live` result count.
- Project dialogs move focus on open, contain keyboard focus, close with Escape, and restore focus to the invoking control.
- The four dimension controls expose `aria-pressed` state and remain usable without the canvas.
- The canvas pauses when the document is hidden and uses a lower frame cap on mobile; its pixel ratio is capped to reduce rendering cost.
- The canvas is decorative and is hidden from assistive technology.
- The layout is checked for horizontal overflow at a 390 px viewport.

## Project accuracy

- PocketPal / Needle 3 and NVIDIA × Nebius are private projects; private repositories and implementation secrets are not exposed.
- The Meta AI App Builder entry describes a submission and does not claim an award.
- SPHEREx Explorer is described as independent student research using public observations, not an official NASA finding.
- The Arduino wheelchair is described as a prototype, not a certified mobility device.
- Mining Lorry Safety is described as a concept, not a deployed or validated safety system.
- Thodu Child Safety has no public repository link until its public accessibility is verified.
- Beyond Pixels is the user's shared Instagram and YouTube creative identity.

## Local preview

Serve the repository root with a static HTTP server and open `/convergence-engine/`. The candidate is also available as `/convergence-engine/experience-v2.html` for direct comparison. The root `index.html` is now the same unified candidate, so the review preview opens the portfolio rather than a separate experiment.

## Validation status

The previous page revision passed GitHub Actions run #55 for HTML checks, JavaScript syntax, and Chromium desktop/mobile smoke tests. This unified revision changes the canvas interaction, makes the unified page the directory homepage, and extends the tests to cover all four dimensions and the root route. The unified revision passed GitHub Actions run #67, including the updated structural checks, JavaScript syntax checks, and Chromium desktop/mobile browser tests.

Automated Chromium smoke tests do not replace physical-device testing on the user's Android phone, screen-reader testing, or broader cross-browser checks. The current Render review deployment is still on the earlier commit `be72c7e5bde75510faebb64422df7ac89702cdc6`, so it does not yet show this unified revision. Do not treat that older preview as this revision.

## Publication boundary

The live GitHub Pages site remains unchanged. Do not merge this branch or promote it to the default branch until the current revision passes CI, the current preview is confirmed to serve the matching commit, and the user has reviewed it.
