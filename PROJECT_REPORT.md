# Project report — Mohamed Hafez Portfolio

# Portfolio overhaul (25 December 2026)

Scope: rebrand the restaurant demo to "Abu Lahab", re-skin NOVA and GYM-BRO,
build four fictional brand studies (VANTA ESTATES, ORIGIN ROAST, IVORY CLINIC,
FORM STUDIO) under `/labs/`, integrate them into the portfolio work list, and ship
and verify everything live. DEV MASTER has no public repo or build; recorded as a
blocker, not invented.

Full detail: `PORTFOLIO_OVERHAUL_REPORT.md`.

- Portfolio: 8 projects (05–08 are the new labs), all with desktop + mobile shots.
- Labs live at `/my-portfolio/labs/{vanta,origin,ivory,form}/`, all HTTP 200.
- NOVA, GYM-BRO and Abu Lahab re-verified live: zero console errors, zero
  horizontal overflow at 1440/1024/768/390/320 px.
- Workflow updated to publish `labs` with the built portfolio.
- Commits: my-portfolio `81990db` (after bot publish), kebda `4019494`,
  nova `9d237ce`, gym `dc7c61d`.

---

# Design correction (25 December 2026)

The reference-led light gallery direction was rejected after the client reviewed it.
The live site is back to the dark room hero, the previous top bar, alternating project
rows and the previous contact close. The only part kept from the new study is the
Three.js voxel `M` opening.

- Restored from commit `e8232fe`: Hero, Nav, Work, Contact, App, index and styles.
- Kept: `IntroScene.jsx`, the fixed `.intro` overlay and its timer (2.9 s + fade).
- Removed: the light/dark theme controller, the hero sculpture and the contour SVG.
- The full reference-led version is preserved on the local branch `backup/reference-v3`
  (commit `88878a9`). Nothing was force-pushed.
- Deployment: commit `87db0d9`, GitHub Pages updated, live CSS cache key confirmed
  `index-CKFIhsDV.css`. The live hero shows the room photo, signature, giant name and
  the four real project rows. Live console has no errors; Spacekit logs its usual
  warning and texture info only.
- Not verified: the live desktop view was seen at a narrow browser panel and at a
  scaled 1200 px viewport; the panel screenshot is the mobile layout. No real phone or
  Firefox/Safari test.

---

Report date: 25 December 2026
Repository: https://github.com/momoh-lang/my-portfolio
Live site: https://momoh-lang.github.io/my-portfolio/

---

# Reference-led interactive portfolio (25 December 2026)

Scope: opening, hero, theme, project presentation, Spacekit placement and the
handoff documents. This is a redesign of the experience, not a new project build.
The real projects, screenshots, links, deployment workflow and backup branch stayed.

Reference: the new 59 s TikTok clip (`1000147933.mp4`). Frames were extracted and read
at 0.2, 6, 9, 11, 13, 17, 21, 26, 30, 34, 38, 42, 46, 50, 54 and 58 s. The full table
is in `REFERENCE_ANALYSIS.md`.

## Implemented

### Opening

- A real Three.js voxel `M` on a dark procedural brick wall: two legs, two diagonals,
  two layers deep, 92 cubes in one `InstancedMesh`.
- Cubes fly in with a stagger, the camera dollies from 10.6 to 8.8, a violet point
  light and a warm key light run across the wall, then the cubes burst toward the lens.
- The overlay lasts 2.9 s and fades for 0.95 s. The 3D canvas is disposed before the
  hero sculpture mounts, so the two contexts never overlap.
- Mobile camera moves back with the viewport aspect so the whole M stays in frame.
- Reduced motion skips the whole stage; no canvas is created.

### Hero

- Light cream gallery default, deep-violet theme second.
- Generated SVG contour fields, soft wash, availability line, Syne name, abstract
  3D core, intro copy, two CTAs and contact links.
- The 3D core is an iridescent torus knot with three orbit rings and 26 shards.
  It follows the pointer, pauses offscreen and on hidden tabs, and has a CSS fallback.
- Name and copy animate only after the opening hands over.

### Theme

- `html[data-theme]` is set before first paint from `localStorage`.
- Toggle uses the View Transitions API; without it, the CSS tokens transition.
- Tokens cover background, ink, muted, lines, accents, hero, contours and buttons.
- The hero object listens for the theme attribute and changes its key, ambient and
  rim lights, so the 3D material reads differently in each mode.
- Tested light and dark on the hero, About, Services, Work and contact.

### Projects

- Real screenshots and data kept for NOVA, Sayyed Kebda, GYM-BRO and DEV MASTER.
- Full-width panels with per-project colour, huge name, category, status, real
  screenshot, summary, technology chips and live/source links.
- Panels stick and overlap during scroll on desktop; stacked normally on mobile.
- Desktop preview uses the real desktop capture; phones use the real mobile capture.
- Hover sweeps a light band and pans down the real page. No CSS mock-ups.
- DEV MASTER keeps a typographic cover and “No public link yet”.

### Spacekit

- Still a separate lazy chunk. It now mounts only when the band is within 320 px of
  the viewport, not at page load. Actual APIs and limits: `SPACEKIT_INTEGRATION.md`.

## Tested

- `bun run build` passes: 54 modules, CSS 53.15 kB (11.83 kB gzip), app 658.25 kB
  (180.63 kB gzip), Spacekit chunk 746.35 kB (196.29 kB gzip).
- Production preview in Chromium: zero page errors, zero console errors.
- No horizontal overflow at 1440, 1366, 768, 390 and 360 px, top and bottom.
- Opening frames captured from the real canvas at 1.5 s and during the fade: bricks,
  cubes, dither-free M and the hero underneath.
- Theme toggle: `data-theme` becomes `dark`, `localStorage` is `dark`, hero background
  becomes `rgb(20, 16, 32)`; light and dark sections inspected.
- Mobile menu opens with five links and closes with Escape.
- All in-page anchors resolve. Contact links unchanged and real.
- Spacekit canvas appears in the band after scrolling; shadows and planet render.
- Reduced motion: no intro, hero copy at opacity 1, page visible, no overflow.

## Verified

- Local production preview only. Browser: headless Chromium.
- The opening and hero were inspected as still frames at desktop and mobile sizes.
- The reference was compared frame by frame in structure, not side by side with a
  recording of this site. No exact match is claimed.

## Not implemented

- A real portrait and the reference's holographic body scan. No portrait was supplied,
  so the centre is an abstract 3D object. This is a deliberate difference.
- GSAP timelines. The two 3D scenes use one short `requestAnimationFrame` loop each;
  removing GSAP removed an unused dependency.
- A third “purple” theme. The dark theme is the deep-violet variation.
- A real 1200 × 630 raster Open Graph image.

## Blocked

None.

## Known issues

- The intro is about 3.85 s in total. Headless timing varies with WebGL start-up, so
  frame captures at a fixed wall-clock time can land in a different phase.
- At 1366 px the first name line is clipped by a few pixels at the panel edge. This
  is intentional edge-to-edge type, but it is a tight fit.
- Spacekit logs a warning about two Three.js copies and an info line about texture
  resolution. Neither is an error.
- Firefox, Safari and real phones were not tested.
- Real frame rate on the i5 / 8 GB laptop was not measured.

## Next steps

1. Review the opening and theme switch on a real phone and on Firefox/Safari.
2. Decide whether the 1366 px name should be 0.2 vw smaller.
3. Add the raster Open Graph image.

## Deployment

- Code and documentation: commit **`2972728`** on `main`.
- Workflow “Deploy portfolio to GitHub Pages”: **completed / success** for `2972728`
  (run 51822097492, 25 December 2026, 17:29 UTC).
- The live HTML began serving the new bundle within about 30 s:
  `assets/index-bM0WfHWB.css` and the new JS entry.
- Live QA at https://momoh-lang.github.io/my-portfolio/ (Chromium, desktop and
  mobile): zero page errors, zero console errors, no missing anchors, no horizontal
  overflow at 1440, 1366, 768, 390 and 360 px.
- Live checks: theme switch persists `dark`; Spacekit canvas appears only after the
  band is reached; menu opens with five links; reduced motion has no intro and shows
  the final hero; the live hero and project panels match the local build.
- Known deployment noise: the branch-based “pages build and deployment” run for the
  bot publish commit `f41df4a` reports **failure**, and the `pages` run for `2972728`
  was cancelled after the deploy workflow published. The branch-root files are still
  served and the live QA passed. This is the same Pages “deploy from a branch” setup
  recorded in the earlier deployment sections; switching Pages → Source to “GitHub
  Actions” would remove the duplicate publisher.

---

# Premium motion refinement (25 December 2026)

Scope: opening motion, continuous life, project presentation and hero cohesion.
No rebuild: the real projects, Spacekit band, hero image, deployment workflow and
earlier documentation stayed as they were.

## Opening

- The curtain move is now a CSS animation, not a timer-driven class. A slow first
  frame could apply the open state and the removal in the same paint, which made
  the old version jump. The panel now leaves on its own `animationend` event, with
  a fallback that waits for a still-running animation instead of cutting it short.
- Each cream half carries a light band on its cut, drawn along the exact diagonal,
  so the seam reads as a lit edge. The halves slide out over 2 s and fade near the
  end (62 % to 100 %), so the hero arrives gradually instead of in one cut.
- The hero panel fades and settles from scale 1.012 over 1.5 s and the photo zooms
  from 1.12 to 1 over 3.4 s. Both start at 0.15 s, under the moving curtain.
- The two name lines rise from 116 % with a small rotate and scale in 1.5 s
  (0.82 s and 1 s delays) and a stronger ease-out.
- The signature is written on: a hard clip sweep opens from left to right over
  1.75 s starting at 1.28 s.
- Intro (1.5 s), buttons (1.68 s), contact icons (1.86 s) and the section nav
  (1.95 s) now arrive one after another, not as one block.
- The finale is stable: after the animation the hero sits at opacity 1 with no
  transform left on the panel.

## Continuous motion

- New `Ambient.jsx`: three violet light pools (38–54 s drifts) and twelve tiny
  motes that rise and fade. Fixed layer, pointer-events off, behind the content.
- Hero floaters went from four to six and now shift a little with the scroll.
- Section reveals add a short blur (9 px) to the rise, with the existing stagger.
- Project screenshots fade in when the image is ready and hold a slow 8 s settle.
  Hover adds a light sweep and a slow pan down the real page.
- Reduced motion hides the curtain and the ambient layer, and shows the final
  hero at once.

## Project presentation

- The preview window lost its visible border and keeps a 5 px radius; a thin ring
  turns the project accent on hover, with an accent shadow. The site content is
  therefore the strongest shape, not the frame.
- Desktop previews returned to 4/3 so more of each real page is visible.
- The phone overlay, giant number, accent chips and live links are unchanged. The
  status label now sits above the frame on every screen size, as a caption line,
  so it no longer covers the site's own navigation inside the screenshot.

## Checks run

- `bun run build` passes: 49 modules, CSS 32.6 kB, app 171 kB, Spacekit chunk
  746 kB (196 kB gzip).
- No horizontal overflow at 1440, 1366, 768, 390 and 360 px.
- No console errors and no page errors on desktop and mobile loads.
- Desktop and mobile screenshots at 4.8 s show the final hero: panel opacity 1,
  photo loaded at 1600 px wide, name box inside the panel, signature at clip 0.
- Reduced motion: no loader, ambient layer `display: none`, panel opacity 1.
- Opening recorded at 1280×720 in Chromium; frames extracted every 0.2 s show the
  closed curtain, the light diagonal seam, the split and the photo underneath.

## Not verified / limits

- The encoded recording lags behind the page: in the video the hero panel appears
  later than the DOM state reports. Timing was therefore checked from computed
  styles and static screenshots, not from the video alone.
- No exact match with the TikTok reference is claimed. Element order and the
  curtain geometry follow the earlier frame study; the new timing was set here and
  was not compared side by side with a fresh recording of the reference.
- Not tested on Firefox, Safari or a real phone. Headless Chromium only.
- Real-device frame rate on a low-end phone was not measured.

## Still open

1. Review the opening on a real phone at normal speed.
2. Decide if the signature font matches the handwritten mark in the reference.
3. A 1200×630 raster Open Graph image is still missing.

---

# Visual correction and real projects (24 December 2026, final round)

## What was wrong

- Project previews were CSS mock-ups (fake browser chrome, skeleton rows, charts).
  They showed generic work and never the real sites.
- Every preview used the same violet composition, with a planet in the old frames.
- The opening was a short violet loader, not the diagonal cream curtain and staged
  reveal in the reference.

## Reference opening, read frame by frame

The artifact “Reference study” holds a 16 s screen recording of the reference site.
Frames were read at 0, 0.3, 0.6, 1.0, 1.5, 2.2, 3.5, 5, 6, 7, 8.5, 10, 12 and 15 s.

| Time | Screen |
| --- | --- |
| 0.0 s | Black room, faint stars, browser chrome over the page. |
| 0.3–1.5 s | A cream/olive panel with hard diagonal edges covers the viewport. |
| 1.5–2.2 s | The panel splits away on the diagonal. No page content is readable yet. |
| 2.2 s | The giant name rises from the bottom-right and is clipped by the screen edge. |
| 2.5–3.5 s | The inset hero photo scales in, the top bar, signature and controls follow. |
| 3.5–16 s | The hero settles; the name moves with the scroll; services scroll in below. |

Element order used on this site: curtain → top bar → giant name (masked rise) →
hero photo (slow zoom) → signature → intro, CTAs and contact buttons.

## Implemented

### Opening

- `Loader.jsx` is now a cream (`#d9d2b6`) curtain split along a diagonal seam. It
  splits at 220 ms, finishes at about 1.4 s and removes itself at 1.75 s.
- `Hero.jsx` renders the giant name inside overflow masks. The two lines rise with a
  0.12 s stagger, after the curtain starts to open.
- The photo zooms from 1.07 to 1, the top bar drops in, the signature fades up, then
  the intro, buttons and social links arrive. A star layer sits behind the panel.
- Scroll parallax moves the giant name on desktop only.
- Reduced motion skips the curtain and shows the final state.

### Projects

Four real entries replace six concepts:

| Project | Status shown | Source |
| --- | --- | --- |
| NOVA | Live concept · in development | momoh-lang.github.io/Nova-official-website-/ |
| Sayyed Kebda | Live demo · unofficial prototype | sayyed-kebda-demo.m56038918.workers.dev |
| GYM-BRO | Live app · installable | momoh-lang.github.io/GYM-BRO-/ |
| DEV MASTER | In development · no public build | no public link was supplied |

- Screenshots were captured from the live sites with Playwright
  (`scripts/capture-projects.mjs`) and stored in `public/projects/`.
- Every screenshot is shown in a landscape window; hovering pans down the real page.
- A real mobile screenshot appears in a phone frame on desktop, and replaces the
  desktop image on screens 620 px and narrower.
- Each project has its own accent colour, alternating column order, an oversized title
  and an oversized outlined number. Links open the live site and the repository.
- DEV MASTER has no screenshot and no link, because no public build exists. It uses a
  typographic cover that says so. Nothing claims it is finished.
- `ConceptFrame.jsx` and all mock-up CSS were deleted.
- Spacekit stays only in the small band between Projects and About.

## Checks run

- `bun run build` — passed, 48 modules, no warnings.
- Chromium at 1440, 1366, 768, 390 and 360 px: zero horizontal overflow, zero page errors.
- Opening frames captured at slowed animation speed show the closed curtain, the
  diagonal split, the masked name rise and the settled hero.
- The 390 px hero was measured: the name ends inside the panel (no clipping), and the
  mobile parallax was disabled after a scroll check showed it pushing the name out.
- All five project and repository links return HTTP 200.
- Mobile presentation of all three live sites was captured and reviewed.

## Publish fix

The first deployment of this round served the new HTML but the screenshots returned 404.
The workflow published only `index.html`, `assets`, `favicon.svg` and `og-image.svg` to the
branch root, so `hero-room.jpg` and `projects/` never reached the live site. The publish
step now copies the whole `dist` folder, and the build check fails if `hero-room.jpg` or
`projects/nova-tall.jpg` is missing. The live site now returns 200 for both.

## Not verified

- Firefox and Safari were not tested.
- iPhone Safari rendering was not tested on real hardware.
- The DEV MASTER platform could not be inspected: no URL or repository was provided.
- The 16 s reference clip shows only the hero and services; other sections keep the
  same visual language but have no direct reference frames.

---

# Deployment fix (24 December 2026, later the same day)

## Root cause

GitHub Pages for this repository was set to **“Deploy from a branch — main / (root)”**.
The `Deploy portfolio to GitHub Pages` workflow did build `aurora-portfolio/dist` and its
artifact deploy reported success, but Pages ignored that artifact. The branch publisher
ran Jekyll over the repository root on every push, so `README.md` became the home page.
That is why the live URL showed the README text.

Proof before the fix: the live HTML contained `generator: Jekyll 3.10.0` and
`/my-portfolio/assets/css/style.css`, and a request for the built bundle
(`/my-portfolio/assets/index-*.js`) returned 404.

## Files changed

- `.github/workflows/deploy.yml` — builds with Bun, verifies `aurora-portfolio/dist`
  (`index.html`, `favicon.svg`, `/my-portfolio/assets/` paths, asset list), publishes the
  build to the branch root, commits it when it changes, tries to switch the Pages build
  type to `workflow`, and still uploads `aurora-portfolio/dist` as the Pages artifact.
- `index.html`, `assets/`, `favicon.svg`, `og-image.svg`, `.nojekyll` at the repository
  root — the published build, so the branch publisher serves the portfolio.
- `.gitignore` — added; `aurora-portfolio/dist` is a build output and is no longer tracked.
- `PROJECT_REPORT.md` — this section.

No site code, style, content, identity, project or Spacekit change was made.

## Build result

`bun run build` in `aurora-portfolio` — passed, 49 modules, no warnings.

```
dist/index.html                       3.30 kB │ gzip:   1.18 kB
dist/assets/index-Dxyll4ta.css       31.65 kB │ gzip:   7.50 kB
dist/assets/index-D17DrPc_.js       168.72 kB │ gzip:  54.43 kB
dist/assets/SpaceStage-BJMUcrGQ.js  746.35 kB │ gzip: 196.29 kB
```

Vite base stays `/my-portfolio/`; every asset URL in `dist/index.html` begins with that
path, so the build works when the branch root is served at `/my-portfolio/`.

## GitHub Actions result

Run for commit `56c71c0` — **completed / success** (build and deploy jobs).
The root publish step then produced commit `6095fe4` (“Publish the built portfolio to the
site root”). The Pages artifact deployment also reported success.

## Deployment URL

https://momoh-lang.github.io/my-portfolio/

## Live verification

Checked in Chromium with Playwright against the live URL after the fix:

- Title: “Mohamed Hafez — Web Developer & Creative Front-End Engineer”.
- Hero renders `MOHAMED / Hafez`; 6 sections, 6 projects, 16 technology chips.
- The CSS and JS load from `/my-portfolio/assets/`; the Spacekit canvas is present.
- No console errors, no page errors, no failed requests.
- The README text is no longer on the page.
- No horizontal overflow at 1440 px, top and bottom.

## Remaining issues

- Repository settings (Pages → Source) still point at a branch. The `gh api` step that
  would switch it to “GitHub Actions” runs but cannot change the setting with the
  workflow token, so the branch-root copy is what is live. Setting Pages → Source to
  “GitHub Actions” in the repository settings would make the artifact the only source;
  the workflow already supports that.
- Every push to `main` produces two commits: the change and the published build.
- At 1100 px wide the technology orbit pushes 45 px past the viewport (found during the
  live check at that width). The required widths (1440, 1366, 768, 390, 360) are clean.
  This was not fixed because this task was limited to deployment.

---

# Site report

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

## Deployment (site build)

- Workflow: `.github/workflows/deploy.yml`, build with Bun, upload `aurora-portfolio/dist`.
- `npm ci` was replaced by `bun install --frozen-lockfile` because no npm lockfile is
  maintained; `package-lock.json` was removed.
- Vite base path `/my-portfolio/` unchanged.
- See the deployment fix section above for the Pages source problem and its solution.
- Backup of the previous design: branch `backup/aurora-v1`.

## Next steps

1. Replace concept frames with real screenshots and live links when the builds exist.
2. Add a real 1200×630 raster Open Graph image; the current one is SVG, which some
   social platforms do not render.
3. Test in Firefox and Safari, and on a real low-end phone.
4. Consider a second language (Arabic) if the audience needs it; the old bilingual
   implementation is on `backup/aurora-v1`.

---

# Visual correction — real projects and opening (25 December 2026)

## What changed
- Removed the four fictional brand studies (VANTA ESTATES, ORIGIN ROAST, IVORY CLINIC, FORM STUDIO) from the portfolio work list. The portfolio now shows four real projects only: NOVA, Sayyed Kebda, GYM-BRO and DEV MASTER.
- DEV MASTER is presented honestly as in development with no public build, no screenshot and no link (typographic cover).
- Refreshed the real screenshots for NOVA, Sayyed Kebda and GYM-BRO from the live sites (desktop tall + mobile).
- Opening: the voxel scene now builds the initials MH (M and H) on the dark brick wall instead of M alone, matching the reference type of two-letter monogram. Camera, dolly, burst and fade timings kept.
- Spacekit stays a small, lazy, viewport-gated band after the projects; no repeated planet.
- No console errors and no horizontal overflow at 1440, 1366, 768, 390 and 360 px (verified locally).

## Verification
- `bun run build` passes (51 modules).
- All project links return HTTP 200 (NOVA, Sayyed Kebda, GYM-BRO and their repositories).
- Opening frames captured and compared against the reference video: dark brick wall, two-letter monogram assembly, camera dolly, cube burst, fade to hero.
- Desktop and mobile screenshots reviewed.

## Not changed
- Hero keeps the restored dark room direction (no portrait supplied).
- Labs remain deployed under /labs/ but are no longer listed as portfolio work.
