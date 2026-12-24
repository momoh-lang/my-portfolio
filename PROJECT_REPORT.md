# Project report — Mohamed Hafez Portfolio

Report date: 24 December 2026
Repository: https://github.com/momoh-lang/my-portfolio
Live site: https://momoh-lang.github.io/my-portfolio/

## What was asked

A complete rebuild of the portfolio from zero: a new creative direction (cinematic,
dark, violet, oversized type, immersive 3D with Spacekit.js), six sections, real
content only, full responsive support, QA and deployment. The previous Aurora /
rain-drop design was rejected and must not be reused.

## What was done

The repository was audited first. The old implementation was preserved on the local
branch `backup/aurora-v1` (commit `0fe0e35`) before any file changed.

### Direction

- New identity: void black (`#04030a`), violet light (`#7c5cff` / `#a78bff`),
  lilac text, mono micro-labels, oversized Space Grotesk headlines with an
  Instrument Serif italic counterweight.
- Layout: full-bleed cinematic hero, marquee strip, large alternating project rows,
  split about section, numbered service rows, an interactive technology orbit,
  and a large contact close.
- Motion: hero entrance, scroll reveals from one IntersectionObserver, marquee,
  hover states, custom cursor on fine pointers, short entry loader. Motion stops
  under `prefers-reduced-motion`.

### 3D

- Spacekit.js `Simulation` in a dedicated lazy chunk.
- Procedural nebula skybox and violet gas-planet texture generated with Canvas 2D,
  so the scene loads no external assets.
- Drag-to-orbit (zoom and pan disabled so the wheel still scrolls), camera framed
  against the headline, planet rotating on its axis.
- Rendering stops when the tab is hidden or the hero is off screen.
- Fallbacks: CSS starfield + CSS planet for screens below 900 px, for
  `prefers-reduced-motion`, and when WebGL or the simulation fails.
- Clean teardown on unmount: stop, scene clear, renderer dispose, context loss.

### Sections

1. Hero — name, title, intro, “Explore my work” and “Contact me”, three facts.
2. Selected work — six concepts, oversized numbers, large markup mock-ups,
   descriptions, objectives, technology chips, “Concept” badges.
3. About — statement, two paragraphs, facts, three principles.
4. Services — five services, each linking to contact.
5. Technologies — 16 technologies in two orbits; hover, focus or click shows the
   group, a note and an honest level (In use / Learning).
6. Contact — headline, email, WhatsApp, GitHub, footer.

Content lives in `src/data/content.js`. Real details only: name, email, WhatsApp,
GitHub and skills taken from the previous verified data file. All six projects are
labelled concepts — no clients, statistics or demos are invented.

## Verified

Checked on the production build served locally, and again on the live GitHub Pages URL
(Chromium, Playwright):

- Production build passes (`bun run build`), 49 modules, no warnings.
- Live page: 6 sections, 6 projects, 16 technology chips, 3D canvas present, loader gone,
  no console errors, no page errors, no HTTP errors (including the Spacekit chunk).
- Contact links resolve to `mailto:m56038918@gmail.com`, `https://wa.me/201117768725`,
  `https://github.com/momoh-lang`.
- No horizontal overflow at 1440, 1366, 768, 390 and 360 px, at the top and the bottom
  of the page.
- Mobile menu opens, closes with Escape, and its links scroll.
- Reduced motion: no WebGL canvas, no CSS planet animation, content visible, no overflow.
- Deep links (`/#about`) scroll to the right section after mount.
- GitHub Actions deployment succeeded; the live HTML references the new bundle.

## Not verified / open

- Firefox and Safari were not tested; only Chromium.
- Real hardware performance on low-end phones was not measured. The 3D chunk is about
  196 kB gzip and is not loaded on mobile.
- The custom cursor was not tried on a touch device with a mouse attached.
- Visual review was done from desktop (1440/1200) and mobile (390) screenshots only.
  The 768 px tablet layout was checked for overflow, not examined visually.
- No real project screenshots exist, so project frames are design mock-ups, clearly
  inside a “Concept” item.

## Known issues

- The planet's lit face is rendered with a basic material. Spacekit's light path made
  the visible face almost black, so no light source is created. The planet is therefore
  evenly lit, not shaded.
- Spacekit's bloom creates a faint dark halo around the planet against the nebula.
- Spacekit logs `Max texture resolution` with `console.info` on startup. It is not an
  error, but it is visible in the console.
- Spacekit 0.1.1 is a young library; its API may change.

## Deployment

- Workflow: `.github/workflows/deploy.yml`, build with Bun, upload `aurora-portfolio/dist`.
- `npm ci` was replaced by `bun install --frozen-lockfile` because no npm lockfile is
  maintained; `package-lock.json` was removed.
- Vite base path `/my-portfolio/` unchanged.
- Latest commit at the time of this report: `7c1e18b`.
- Backup of the previous design: branch `backup/aurora-v1`.

## Next steps

1. Replace concept frames with real screenshots and live links when the builds exist.
2. Add a real 1200×630 raster Open Graph image; the current one is SVG, which some
   social platforms do not render.
3. Test in Firefox and Safari, and on a real low-end phone.
4. Consider a second language (Arabic) if the audience needs it; the old bilingual
   implementation is on `backup/aurora-v1`.
