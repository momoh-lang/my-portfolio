# Changelog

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
