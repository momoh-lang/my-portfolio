# Requirements — Mohamed Hafez Portfolio

## Design correction — 25 December 2026

The client rejected the light gallery direction and asked for the previous look.

- The dark room hero, previous top bar, alternating project rows and previous contact
  are required again (restored from `e8232fe`).
- The new Three.js voxel `M` opening stays.
- No light/dark theme switch, no 3D identity core, no contour hero.
- Real projects, screenshots, links, statuses and deployment stay unchanged.
- The full reference-led version is kept on `backup/reference-v3` for reference only.

---

## Revision 3 — 25 December 2026

Source: the new 59 s TikTok reference and the master prompt supplied with it.
This revision replaces the earlier dark-only direction.

### Identity and look

- Light cream/lavender gallery is the default. A deep-violet night theme is the
  second mode. Both must cover hero, navigation, sections and the 3D scene.
- Oversized Syne display type, Space Grotesk body, JetBrains Mono labels, Instrument
  Serif accent. No generic template cards.
- The hero uses an abstract 3D identity core. No fake portrait.
- Organic contour backgrounds, not random particles or glass panels.

### Opening

- Real 3D voxel `M` built from geometry, on a dark brick wall, with a camera move.
- No jump between loader and hero. Reduced-motion and no-WebGL fallbacks.
- Short: under 4 s, once per visit, never blocking pointer or scroll controls.

### Theme

- A visible light/dark control, saved between visits, with a coordinated transition
  of background, type, lines, navigation, buttons and 3D environment.
- Readable contrast in both modes.

### Projects

- Keep the four real projects, real screenshots, real statuses and live/repository
  links. DEV MASTER keeps an honest typographic cover.
- Full-width stacked panels with different colours and scales; not identical cards.
- Real screenshots stay the dominant element; no CSS mock-ups.

### 3D and performance

- Three.js for the opening and the hero object. Spacekit.js stays a real, lazy,
  viewport-gated scene. Document actual APIs in `SPACEKIT_INTEGRATION.md`.
- One WebGL context at a time where practical. Stop rendering when hidden or offscreen.
- Target hardware: Windows 10, i5, 8 GB RAM, SSD.

### Responsive and checks

- 1440, 1366, 768, 390 and 360 px. Zero horizontal overflow.
- Production build, console inspection, reduced motion, menu, links, WebGL canvas.
- Deploy and verify the live GitHub Pages URL.

### Honesty

- Never claim a reference match without a visual comparison. Mark unverified items.
- Update `PROJECT_REPORT.md`, `TECH_STACK.md`, `CHANGELOG.md` and
  `SPACEKIT_INTEGRATION.md` with the real state.

---

Source: “Master project prompt” supplied by the client on 24 December 2026.
This file records what the site must do. `PROJECT_REPORT.md` records what is done.

## 1. Identity

- Name: Mohamed Hafez.
- Title: Web Developer.
- Goal: attract real clients and show professional front-end skill.
- Direction: premium, cinematic, dark, violet accents, oversized editorial type.
- The reference video is inspiration only. The visual identity must be original.

## 2. Visual rules

Required: deep black / charcoal backgrounds, controlled purple-violet accents, large
headlines, high-quality 3D, smooth purposeful motion, strong hierarchy, generous space,
clean section transitions, premium micro-interactions.

Not allowed: template layouts, generic AI look, excessive gradients, tiny hero,
unnecessary glassmorphism, small project cards, crowded interfaces, walls of text,
fake testimonials or fake statistics.

## 3. Spacekit.js

- Must be a core 3D technology, used where it makes sense.
- Real API must be investigated before use (`Simulation`, `createSkybox`,
  `createSphere`, `createLight`, `renderOnlyInViewport`, `stop`).
- Needs: skybox, celestial object, depth and camera framing, loading state,
  WebGL fallback, mobile fallback, reduced-motion support, no rendering when unseen.

## 4. Sections

1. **Hero** — name, title, 3D environment, short intro, CTA “Explore my work”,
   secondary CTA “Contact me”.
2. **Selected work** — large presentations, oversized numbers, large visual frames,
   description, technologies, objective, live/source links only when real.
   Concept projects must be labelled as concepts.
3. **About** — who, what is built, approach, interests, commitment to learning. Concise.
4. **Services** — website development, landing pages, responsive web apps, AI
   integration, custom web experiences. No unsupported expertise claims.
5. **Technologies** — interactive visual system; only real technologies with honest
   labels (in use / learning).
6. **Contact** — strong headline, WhatsApp, email, GitHub, clear CTA.

## 5. Motion

Smooth scrolling, scroll reveals, cinematic transitions, interactive 3D, custom cursor
where appropriate, hover states, responsive navigation, loading transition, subtle
background movement. Motion must never block reading or navigation.

## 6. Technical

- Inspect the existing repository first; keep the framework unless there is a reason.
- Clean components, reusable parts, maintainable CSS, organised assets, no duplicated
  logic, no unneeded dependencies, no placeholder features, no dead buttons or links.
- Semantic HTML, accessible controls, SEO metadata, optimised assets, lazy loading,
  error handling.

## 7. Responsive

Test at 1440, 1366, 768, 390 and 360 px. No horizontal overflow, no overlap, readable
type scaling, touch-friendly navigation, mobile-friendly 3D fallback, good performance
on an i5 / 8 GB laptop.

## 8. Workflow

1. Audit the repository and preserve a backup.
2. Define the creative direction.
3. Build the site.
4. QA: production build, browser test, responsive test, links, console, WebGL, performance.
5. Deploy to GitHub Pages and open the live site.

## 9. Honesty rules

- Never claim a feature is verified unless it was tested.
- Never invent projects, clients or achievements.
- Keep `PROJECT_REPORT.md`, `REQUIREMENTS.md`, `TECH_STACK.md` and `CHANGELOG.md` current.

## 10. Acceptance criteria

- Production build passes with no errors.
- No console errors, no horizontal overflow at the five widths, no 404s.
- Hero shows the 3D environment on desktop and a fallback on mobile / reduced motion.
- All six sections present with real content and working links.
- Contact links open email, WhatsApp and GitHub correctly.
- Documented state matches the repository.
