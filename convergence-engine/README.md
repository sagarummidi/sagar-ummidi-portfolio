# Convergence Engine — experimental portfolio

This directory contains an isolated immersive portfolio prototype. It is intentionally separate from the root portfolio and is not used by the existing GitHub Pages deployment.

## Experience direction

**Hybrid cinematic entry:** the 3D environment creates the first impression, while standard navigation and a readable HTML portfolio remain available at all times.

- A geometric instrument introduces the experience.
- Four project dimensions organize the work: AI & Edge, Space & Exploration, Engineering, and Creative & Software.
- Selecting a dimension opens an accessible HTML project panel.
- About, Contact, and standard portfolio content remain ordinary document content.
- Optional atmospheric sound is off by default and starts only after an explicit user action.

## Current prototype

- One self-contained HTML document.
- Three.js is loaded as an ES module from jsDelivr (Three.js 0.170.0).
- Procedural geometry; no downloaded 3D models or image assets.
- Adaptive renderer pixel ratio, a 30 fps mobile / 60 fps desktop render cap, and a CSS 2D fallback for initialization failure or WebGL context loss.
- Touch-friendly dimension buttons, modal keyboard focus containment, Escape dismissal, body-scroll locking, focus restoration, semantic navigation, and reduced-motion handling.
- Existing mineral-paper / deep-pine / muted-teal / clay palette is retained.

## Preview locally

Serve the repository root with any static HTTP server, then open:

`/convergence-engine/`

ES modules and import maps should be tested over HTTP(S), not by opening the file directly with `file://`.

## Known limitations — prototype 01

- This is a visual and interaction prototype, not the finished portfolio.
- The central instrument and all four project dimensions are procedural Three.js scenes: a connected AI lattice, spectral orbital system, mechanical/circuit assembly, and layered creative signal field.
- Selecting a dimension now moves the camera toward a dimension-specific position and look target, adjusts the field of view, and reveals the matching visual system. Camera movement is eased and reduced-motion mode applies the destination framing immediately.
- Responsive camera presets are rebuilt on viewport resize so the composition can adapt between phone and desktop layouts.
- The prototype source is checked by GitHub Actions for HTML structure, required controls/content, mobile-rendering safeguards, and JavaScript module syntax. A passing CI run does not replace browser or physical-device testing.
- The sound toggle currently creates a quiet synthesized placeholder tone; it is intentionally disabled until a visitor opts in. It needs a more considered original sound design or removal before production.
- The renderer caps its draw cadence at 30 fps on narrow/mobile layouts and 60 fps on wider layouts; this is a conservative battery/GPU-load measure, not a measured performance guarantee. The existing pixel-ratio cap remains in place.
- WebGL context loss now switches to the CSS 2D fallback. The fallback is intentionally conservative; automatic GPU-context recovery has not been device-tested.
- No claim is made that mobile frame-rate, thermal behavior, accessibility, or cross-browser behavior has passed device testing.
- CDN access is required for Three.js and the optional web fonts. The HTML fallback remains available if the Three.js import fails.
- Project exhibits now include compact project-format labels and direct links only where the public destination is verified. The SPHEREx site is described as independent student research, not an official NASA result. Private project repositories are not linked or exposed. The Thodu repository link remains withheld pending public-access verification.

## Next engineering stages

1. Verify the first scene in desktop and mobile browsers, including WebGL failure.
2. Tune geometry, composition, and responsive camera framing using real device recordings.
3. Verify and tune the new camera choreography on real desktop and mobile browsers; then develop deeper cross-scene transformations.
4. Expand project case studies only when screenshots, repositories, outcomes and project roles can be verified.
5. Replace the placeholder tone with an original, optional soundscape or remove audio.
6. Run performance, accessibility, keyboard, touch, and reduced-motion checks before considering publication.

## Safety boundary

Do not copy this prototype into the root site or change the live Pages deployment until the user has reviewed the preview and explicitly approved promotion.

## Portfolio page v2

`experience-v2.html` is a separate, lightweight portfolio page that can be previewed at `/experience-v2.html` when the preview deployment is current. It keeps the four fields visible in the hero through quick-navigation controls; each control filters the matching project category and moves the visitor to the work section. The page also includes project filters with a live result count, accessible project-detail dialogs with keyboard focus containment, responsive navigation, reduced-motion handling, and social-sharing metadata. It uses a 2D canvas field rather than Three.js.

The current page revision passed GitHub Actions run #55, including HTML structure checks, JavaScript syntax checks, and Chromium smoke tests for project filtering, four-field navigation, project-dialog keyboard focus containment and restoration, mobile navigation, and horizontal overflow. A separate Render review preview is live at `https://beyond-pixels-review-preview.onrender.com/experience-v2.html` from the same commit. Automated desktop/mobile browser smoke tests do not replace physical-device, screen-reader, or broader cross-browser testing. Do not promote this page to the live GitHub Pages site until those checks and user review are complete.
