# Tech stack

## Runtime

| Layer | Choice | Version |
| --- | --- | --- |
| UI library | React | 18.3.1 |
| Build tool | Vite | 5.4.10 (5.4.21 installed) |
| 3D space engine | spacekit.js | 0.1.1 |
| Styling | Plain CSS (`src/styles.css`) | — |
| Fonts | Space Grotesk, Instrument Serif, JetBrains Mono (Google Fonts) | — |

## Dependencies

`package.json` keeps only what the site ships:

- `react`, `react-dom` — UI.
- `spacekit.js` — the hero space simulation. It bundles its own Three.js 0.135 and
  postprocessing, so the site does not import Three.js separately.

Removed during this rebuild: `@react-three/fiber`, `@react-three/drei`, `three`, `gsap`
(no longer used), and the previous `i18n.jsx` / rain-drop components.

## Architecture

```
index.html                  meta, Open Graph, JSON-LD, fonts
src/main.jsx                React root
src/App.jsx                 page shell + scroll reveal + deep-link fix
src/components/             one component per section + Loader, Cursor, ConceptFrame
src/space/SpaceStage.jsx    Spacekit simulation, lazy-loaded chunk
src/lib/spaceTextures.js    canvas-generated skybox and planet textures
src/hooks/                  reduced motion, scroll reveal, active section
src/data/content.js         all text, links and project data
src/styles.css              design tokens, layout, motion, breakpoints
public/                     favicon.svg, og-image.svg
```

## 3D notes

- `new Spacekit.Simulation(host, { camera, startPaused, jdPerSecond })` appends its own
  canvas to `host`. The host is `.space-stage` (82% of the hero width, masked on the left).
- Skybox and planet textures are generated in the browser with Canvas 2D, so the scene
  makes no external asset requests.
- No light source is created on purpose: with Spacekit's light path the sphere shader
  renders the visible face almost black. Without lights the sphere uses a basic material
  and reads as a lit gas giant.
- Orbit controls are limited to drag: zoom and pan are off so the wheel keeps scrolling
  the page.
- `renderOnlyInViewport()` plus a `visibilitychange` handler stop the render loop when the
  hero is off screen or the tab is hidden.
- Loaded only when: WebGL is present, viewport ≥ 900 px, and reduced motion is not set.
- Cleanup stops the simulation, disposes the renderer, forces context loss and removes the
  canvas.

## Deployment

- GitHub Pages, workflow `.github/workflows/deploy.yml` (root of the repository).
- Builds `aurora-portfolio` with `npm ci && npm run build` on Node 20 and uploads
  `aurora-portfolio/dist`.
- Vite `base: '/my-portfolio/'` — required for project pages.
- Live URL: https://momoh-lang.github.io/my-portfolio/

## Commands

```bash
cd aurora-portfolio
npm install      # or: bun install
npm run dev
npm run build
npm run preview
```

There is no TypeScript in this project, so no `tsc --noEmit` step exists.
