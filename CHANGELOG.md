# Changelog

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
