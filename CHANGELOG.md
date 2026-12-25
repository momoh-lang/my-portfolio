# Changelog

## 25 December 2026 — Opening and hero handoff

- The hero no longer settles behind the opening. Its reveal now starts when the M
  overlay begins to fade, so the room, signature and name build in sequence.
- Reduced motion shows the settled hero at once and skips the opening.

## 25 December 2026 — Design correction

- The light gallery, theme switch and 3D identity core were rejected in review.
- Restored the dark room hero, previous top bar, alternating project rows and contact
  from `e8232fe`.
- Kept the Three.js voxel `M` opening (about 3.85 s, reduced-motion skip).
- Kept the lazy Spacekit band loading.
- Preserved the full reference-led version on local branch `backup/reference-v3`.
- Removed the theme controller, hero sculpture and contour component from the build.

## 25 December 2026 — Reference-led interactive identity

Built from the new 59 s TikTok reference, frame by frame (`REFERENCE_ANALYSIS.md`).
No project content was invented and the real screenshots and links stayed.

### Added

- `IntroScene.jsx` — a real Three.js voxel `M`: two legs and two diagonals made of
  92 cubes on a dark brick wall, slow camera dolly, violet key and rim light, then a
  burst toward the lens. Drawn with one `InstancedMesh`; disposed after the fade.
- `HeroObject.jsx` — an abstract identity core: iridescent torus knot, three orbit
  lines and floating shards that follow the pointer. One renderer, paused offscreen
  and when the tab is hidden.
- `Topography.jsx` — generated SVG contour fields for the hero.
- `lib/theme.js` — light and deep-violet themes, saved in `localStorage`, switched
  with the View Transitions API when available.
- Full-bleed dark contact close with the name at poster scale.
- `REFERENCE_ANALYSIS.md` and `SPACEKIT_INTEGRATION.md`.

### Changed

- The cream curtain is replaced by the voxel opening (2.9 s plus 0.95 s fade).
- Hero is now a light cream gallery: name across the composition, abstract 3D core,
  contour terrain, availability line, copy, two CTAs, contact links.
- Top bar: brand left, links centred, theme control and “Start a project” right.
- Projects are full-width stacked panels that stick and overlap while scrolling.
  Each has its own colour, huge name, status, real screenshot, copy and links.
- About, Services and Technologies follow the light/dark tokens. Contact stays dark.
- Spacekit band now loads its chunk only when the band nears the viewport.
- Fonts: Syne added for display; Mrs Saint Delafield removed with the old signature.
- Dependencies: removed unused `@react-three/fiber`, `@react-three/drei` and `gsap`.

### Kept

- NOVA, Sayyed Kebda, GYM-BRO and DEV MASTER data, screenshots, statuses and links.
- Spacekit implementation and deployment workflow.
- Reduced-motion support, custom cursor, scroll reveals, real contact channels.

## 24 December 2026 — Real projects and the reference opening

### Changed

- Project showcase rebuilt around four real entries: NOVA, Sayyed Kebda, GYM-BRO
  and DEV MASTER. Each shows its exact status: live concept, live demo, live app or
  in development.
- Large screenshots captured from the live sites replace every CSS mock-up. Hover pans
  the real page; a mobile screenshot sits in a phone frame on desktop and becomes the
  main image at 620 px and below.
- Every project has its own accent colour, alternating layout, oversized title and
  outlined number. Links point to the live site and repository where they exist.
- The opening now follows the reference: a cream curtain with a diagonal seam splits
  away, the giant name rises through a mask, the photo zooms in, then the signature,
  intro, buttons and contacts appear.
- Tablet layout shows the desktop screenshot; the mobile screenshot is used only on
  phones. Mobile scroll parallax on the name was removed to stop clipping.

### Added

- `scripts/capture-projects.mjs` — Playwright capture of the live projects.
- `public/projects/` — desktop, tall and mobile screenshots of the three live sites.

### Removed

- `ConceptFrame.jsx`, all mock-up CSS, six invented concept projects and their copy.

## 24 December 2026 — Visual redesign to match the reference video

Rebuilt the layout against the supplied TikTok reference (16 s, 1024×576).

### Added

- Hero photograph of a dark developer workspace (`public/hero-room.jpg`, AI-generated,
  compressed to 1200 px wide / 120 kB).
- Handwritten signature font (Mrs Saint Delafield) over the photo.
- Compact three-part top bar: name, “available for work & freelance”, links.
- Floating violet dots, round contact buttons, giant name clipped at the right edge.
- Small Spacekit window (band) between Projects and About.

### Changed

- Projects: one giant “SELECTED PROJECTS /” line, then alternating editorial
  case studies with large previews and “( 01 )” numbers.
- Services: reference layout — “WHAT I DO /”, then “( 01 )” + title + paragraph +
  three sub-items on hairline rules.
- About: large “WEB / Developer” role type, tighter bio, facts table, principles as
  ruled rows, workspace photo instead of an invented portrait.
- Technologies: replaced the interactive orbit with a quiet four-column table.
- Contact: giant “LET’S TALK /” over channel rows.
- Loader, buttons and palette moved to the room-photo identity.

### Removed

- The giant planet hero and the CSS planet fallback.
- The marquee strip and the technology orbit.

### Kept

- Spacekit (small band only), project data, contact details, `backup/aurora-v1` branch,
  scroll reveals, reduced-motion support, the deployment workflow.

## 24 December 2026 — Full rebuild

The Aurora / rain-drop direction was rejected by the client and replaced.

### Added

- New visual identity: void black, violet light, oversized editorial type, mono labels.
- Spacekit.js hero environment: procedural nebula skybox, violet gas planet, drag-to-orbit
  camera, viewport and visibility aware rendering.
- CSS sky and planet fallback for mobile, reduced motion and devices without WebGL.
- Sections: hero, marquee, selected work, about, services, technologies, contact.
- Interactive technology orbit with honest “in use / learning” levels.
- Markup interface mock-ups per project (`ConceptFrame`) instead of invented screenshots.
- Scroll reveal (single IntersectionObserver), active-section nav, mobile menu,
  custom cursor, short entry loader.
- Handoff documents: `PROJECT_REPORT.md`, `REQUIREMENTS.md`, `TECH_STACK.md`,
  `CHANGELOG.md`.
- New favicon and Open Graph image in the new identity.

### Removed

- Rain-drop character, narration, speech synthesis, transcript and all audio controls.
- Aurora palette, aqua accents and the previous hero composition.
- `i18n.jsx`, Arabic/English switching, `TopBar.jsx`, `Story.jsx`, `Projects.jsx`,
  `ProjectPreview.jsx`, `three/` scenes, `data/site.js`, `data/projects.js`.
- Dependencies: `@react-three/fiber`, `@react-three/drei`, `three`, `gsap`.

### Decisions

- English-only site this round. The master prompt defines English copy and no language
  switcher; the Arabic version remains available in the `backup/aurora-v1` branch.
- All six projects stay labelled “Concept”: there are no real client builds, live demos
  or screenshots to show.
- Spacekit runs without a light source because its sphere shader rendered the lit face
  nearly black; the basic material reads better and matches the art direction.
