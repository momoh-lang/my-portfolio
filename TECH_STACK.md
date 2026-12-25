# Tech stack

Updated 25 December 2026, after the design correction.

## Runtime

| Layer | Choice | Version |
| --- | --- | --- |
| UI library | React | 18.3.1 |
| Build tool | Vite | 5.4.21 |
| 3D opening | Three.js | 0.169.0 |
| Astronomy band | spacekit.js | 0.1.1 |
| Styling | Plain CSS (`src/styles.css`) | — |
| TypeScript | Not used | — |

## Dependencies

- `react`, `react-dom` — UI.
- `three` — only `IntroScene.jsx`, the voxel opening.
- `spacekit.js` — the space band. It bundles its own Three.js 0.135.

No animation library. No theme library.

## Fonts

- **Space Grotesk** — display and body.
- **Instrument Serif** — the italic “Developer” in About.
- **JetBrains Mono** — labels and numbers.
- **Mrs Saint Delafield** — the hero signature.
- **Syne** — only the small “MH” mark inside the opening overlay.

## Architecture

```
index.html                  meta, fonts
src/App.jsx                 page shell, scroll reveal, deep links
src/components/
  Loader.jsx                fixed opening overlay, 2.9 s + 0.95 s fade
  IntroScene.jsx            Three.js voxel M, brick wall, camera dolly, burst
  Hero.jsx                  dark room photo, signature, giant name, CTAs
  Nav.jsx                   top bar and mobile menu
  Work.jsx                  alternating project rows, real screenshots
  SpaceBand.jsx             lazy, viewport-gated Spacekit wrapper
  About / Services / Tech / Contact
  Ambient / Cursor
src/space/SpaceStage.jsx    Spacekit simulation (separate chunk)
src/lib/spaceTextures.js    Canvas-generated skybox and planet textures
src/data/content.js         all text, links and project data
src/styles.css              tokens, layout, motion, breakpoints, intro styles
```

## WebGL

1. Opening: one renderer, disposed when the overlay unmounts.
2. Spacekit: a second context by necessity; it creates its own renderer. It is
   desktop-only, lazy (loads within 320 px of the band) and stopped when offscreen or
   hidden. Details in `SPACEKIT_INTEGRATION.md`.

## Motion

- CSS transitions and keyframes for the hero reveal, ambient layer, reveals and hover.
- One short `requestAnimationFrame` loop for the opening.
- `prefers-reduced-motion` skips the opening and the CSS motion.

## Deployment

- GitHub Pages, workflow `.github/workflows/deploy.yml`.
- Build with Bun, publish `aurora-portfolio/dist` to the branch root.
- Vite `base: '/my-portfolio/'`.
- Live: https://momoh-lang.github.io/my-portfolio/
- Backup of the rejected light version: local branch `backup/reference-v3`.
- Backup of the first Aurora design: `backup/aurora-v1`.

## Commands

```bash
cd aurora-portfolio
bun install
bun run dev
bun run build
bun run preview
```
