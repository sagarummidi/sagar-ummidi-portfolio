# Sagar Ummidi — Portfolio

A responsive, static portfolio using semantic HTML, CSS and vanilla JavaScript. The visual system is custom-built around a warm mineral-paper palette, deep pine, muted teal and clay accents.

## Preview branch

The current redesign is being developed on `redesign/convergence-field`. The live `main` branch is not changed by this work.

## Live deployment

The existing GitHub Actions workflow deploys the repository root from `main` to GitHub Pages. It does not deploy this review branch, so the redesign will not replace the live portfolio until it is merged.

## Design and implementation

- Custom editorial layout with responsive desktop and mobile compositions
- Procedural canvas topology in the hero; no WebGL, framework or animation dependency
- CSS/SVG project diagrams instead of stock imagery
- Project category filters, scroll progress and section reveals
- Keyboard-visible focus states, skip link and reduced-motion fallback
- Canvas animation pauses when the hero is off-screen or the browser tab is hidden
- No build step or package installation required

## Content notes

Project descriptions distinguish public repositories, private repositories, hackathon submissions, prototypes and concepts. No competition wins, production deployments or measured impact are claimed. The public contact email is shown as supplied.

## Local preview

Open `index.html` in a modern browser. The only optional network dependency is Google Fonts; system font fallbacks are included.
