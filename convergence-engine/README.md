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
- Adaptive renderer pixel ratio and a CSS 2D fallback if WebGL initialization fails.
- Touch-friendly dimension buttons, keyboard Escape to close project panels, focus restoration, semantic navigation, and reduced-motion handling.
- Existing mineral-paper / deep-pine / muted-teal / clay palette is retained.

## Preview locally

Serve the repository root with any static HTTP server, then open:

`/convergence-engine/`

ES modules and import maps should be tested over HTTP(S), not by opening the file directly with `file://`.

## Known limitations — prototype 01

- This is a visual and interaction prototype, not the finished portfolio.
- The central instrument and all four project dimensions are procedural Three.js scenes: a connected AI lattice, spectral orbital system, mechanical/circuit assembly, and layered creative signal field.
- Selecting a dimension scales its visual system into view behind the readable project panel. This is a first transition pass, not yet a fully choreographed camera journey.
- The prototype source has been corrected for ES-module scope and duplicate state declarations; the CI syntax check now targets the extracted `.mjs` module. A successful GitHub Actions run still needs to be confirmed.
- The sound toggle currently creates a very quiet synthesized tone; it is intentionally disabled until a visitor opts in. It will need a more considered sound design or removal before production.
- No claim is made that mobile frame-rate, thermal behavior, accessibility, or cross-browser behavior has passed device testing.
- CDN access is required for Three.js and the optional web fonts. The HTML fallback remains available if the Three.js import fails.
- Project descriptions are conservative. Private project repositories are not linked or exposed.

## Next engineering stages

1. Verify the first scene in desktop and mobile browsers, including WebGL failure.
2. Tune geometry, composition, and responsive camera framing using real device recordings.
3. Develop authored camera paths and more expressive cross-scene transformations.
4. Add verified public project links and richer project evidence.
5. Replace the placeholder tone with an original, optional soundscape or remove audio.
6. Run performance, accessibility, keyboard, touch, and reduced-motion checks before considering publication.

## Safety boundary

Do not copy this prototype into the root site or change the live Pages deployment until the user has reviewed the preview and explicitly approved promotion.