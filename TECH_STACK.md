# Tech stack

Updated 25 December 2026.

## Runtime

| Layer | Choice | Version |
| --- | --- | --- |
| UI library | React | 18.3.1 |
| Build tool | Vite | 5.4.21 |
| 3D | Three.js | 0.169.0 |
| Astronomy | spacekit.js | 0.1.1 |
| Styling | Plain CSS (`src/styles.css`) | — |
| TypeScript | Not used | — |

## Dependencies

`package.json` keeps only what ships:

- `react`, `react-dom` — UI.
- `three` — the voxel opening (`IntroScene`) and the hero sculpture (`HeroObject`).
- `spacekit.js` — the lazy space band. It bundles its own Three.js 0.135.

`@react-three/fiber`, `@react-three/drei` and `gsap` are not used and are not listed.

The opening and the sculpture use a hand-written `requestAnimationFrame` loop. The
timelines are short (one intro, one object), so a timeline library was not needed.

## Fonts

Google Fonts, one request:

- **Syne** 600/700/800 — display face, hero name, project names, contact poster.
- **Space Grotesk** 300–700 — body, navigation, buttons, mobile hero name.
- **Instrument Serif** italic — the “Developer” counterweight in About.
- **JetBrains Mono** 400/500 — labels, numbers, status lines.

## Architecture

```
index.html                  meta, theme bootstrap, fonts
src/main.jsx                React root
src/App.jsx                 page shell, intro state, scroll reveal, deep links
src/lib/theme.js            light/dark theme, storage, View Transition switch
src/components/
  Loader.jsx                fixed opening stage, 2.9 s + 0.95 s fade
  IntroScene.jsx            Three.js voxel M, brick wall, camera dolly, burst
  Hero.jsx                  topographic hero, name, copy, actions, dark mount gate
  HeroObject.jsx            Three.js identity core, pointer motion, pause when unseen
  Topography.jsx            generated SVG contour fields
  Nav.jsx                   brand, centred links, theme control, Start a project
  Work.jsx                  stacked sticky project panels with real screenshots
  SpaceBand.jsx             lazy, viewport-gated wrapper for Spacekit
  About / Services / Tech / Contact
  Ambient.jsx               CSS light pools and motes
  Cursor.jsx                custom pointer on fine-pointer devices
src/space/SpaceStage.jsx    Spacekit simulation (separate chunk)
src/lib/spaceTextures.js    Canvas-generated skybox and planet textures
src/data/content.js         all text, links and project data
src/styles.css              tokens, layout, themes, motion, breakpoints
```

## WebGL contexts

1. Opening: own renderer, disposed at about 3.85 s.
2. Hero sculpture: mounted 1.05 s after the opening starts to fade, so it never
   overlaps the opening context.
3. Spacekit: lazy, desktop-only, second context by necessity (see
   `SPACEKIT_INTEGRATION.md`).

## Theme

`html[data-theme]` is set by an inline script before first paint and by
`lib/theme.js` after a click. Tokens cover background, ink, lines, accents, hero,
contours and buttons. The toggle uses the View Transitions API when available and a
CSS token transition otherwise. Reduced motion skips the reveal.

## Motion

- CSS transitions and keyframes for the intro overlay, hero reveal, contours,
  ambient pools and project hover.
- One `requestAnimationFrame` loop per 3D scene, each paused when hidden or offscreen.
- One IntersectionObserver for scroll reveals.
- No GSAP, no animation library.

## Deployment

- GitHub Pages, workflow `.github/workflows/deploy.yml`.
- Build with Bun, publish `aurora-portfolio/dist` to the branch root (`main`).
- Vite `base: '/my-portfolio/'`.
- Live: https://momoh-lang.github.io/my-portfolio/
- Backup branch from the first design: `backup/aurora-v1`.

## Commands

```bash
cd aurora-portfolio
bun install
bun run dev
bun run build
bun run preview
```
