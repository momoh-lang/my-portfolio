# Portfolio overhaul report — 25 December 2026

Scope: a full overhaul of the portfolio and its live projects. The restaurant demo was
rebranded to a fictional Arabic brand, NOVA and GYM-BRO were re-skinned, four new
fictional brand studies were built and added to the work list, and everything was
shipped and verified live.

Repositories involved:

- `momoh-lang/my-portfolio` (this repo) — portfolio + the four lab sites under `/labs/`.
- `momoh-lang/Nova-official-website-` — NOVA.
- `momoh-lang/GYM-BRO-` — GYM-BRO.
- `momoh-lang/sayyed-kebda-demo-` — restaurant demo, now "Abu Lahab" (Cloudflare Worker).

A search for a "DEV MASTER" repository returned nothing; no public build or repo
exists, so it is recorded as blocked. Nothing was invented for it.

## What changed

### 1. Restaurant demo → "Abu Lahab"

- Rebranded `sayyed-kebda-demo-` to the fictional Arabic restaurant "Abu Lahab".
- New `public/index.html`, `styles.css`, `app.js`, `favicon.svg`, plus README and
  a design brief in Arabic.
- Menu filtering, product sheet, cart drawer, quantity, checkout with order code
  `AL-…` all kept and re-tested.

### 2. NOVA redesign

- Full Arabic, right-to-left, violet theme rebuild.
- Tabbed features with keyboard arrows, mobile menu with Escape, no horizontal
  overflow. Verified locally and live.

### 3. GYM-BRO re-skin

- Hero + quick-stats markup plus a v2 CSS layer only. No JavaScript touched.
- Fixed a sticky header that overflowed 8 px at 1024/768 px.
- Arabic/English toggle and plans/training pages unchanged and error-free.

### 4. Four fictional brand studies

Built as static sites under `aurora-portfolio/public/labs/` and served from
`/my-portfolio/labs/<name>/` (no new repositories):

| Brand | Type | Live URL |
| --- | --- | --- |
| VANTA ESTATES | Luxury real-estate listings | `/my-portfolio/labs/vanta/` |
| ORIGIN ROAST | Coffee e-commerce | `/my-portfolio/labs/origin/` |
| IVORY CLINIC | Medical clinic booking | `/my-portfolio/labs/ivory/` |
| FORM STUDIO | Architecture portfolio | `/my-portfolio/labs/form/` |

Each one has its own `index.html`, `style.css`, `app.js` and `favicon.svg`.
All four are clearly labelled "Fictional concept · in-house demo" on the portfolio.
No clients, payments, reviews or testimonials were invented.

### 5. Portfolio integration

- `src/data/content.js` now lists 8 projects (05–08 are the new labs), with
  `live: '/my-portfolio/labs/…/'` and the "Fictional concept · in-house demo"
  status. `work.intro` and `work.note` updated.
- 4 desktop (1440×900) and 4 mobile (390×844) screenshots captured and stored in
  `public/projects/{name}-{tall,mobile}.jpg`.
- `.github/workflows/deploy.yml` updated to include `labs` in the publish step
  (they were missing, which caused 404s, then 200s after the fix).

## QA results (live URLs, Chromium, Playwright)

All eight pages: zero console errors, zero page errors, no horizontal overflow at
1440, 1024, 768, 390 and 320 px.

- Portfolio: 8 cases, all titles present, all images load after scroll, 0 overflow.
- VANTA: 6 listings, "Villas" filter → 3, modal opens and closes with Escape,
  3 thumbnails, beds filter → 4.
- ORIGIN: 6 products, 5 chips, filter → 2, sheet opens, 500 g price "EGP 348",
  cart count "1".
- IVORY: 4 services, 4 toggles, 4 FAQ items, bad email → 2 `.field.bad`,
  valid submit → success visible.
- FORM: 4 rows, only one panel open at a time.
- NOVA: tabs switch, keyboard arrows move, mobile menu opens/closes, 0 overflow.
- GYM-BRO: 147 cards, chest filter → 25, search "سكوات" → 21, detail opens,
  AR/EN toggle works, plans/training pages error-free.
- Abu Lahab: 13 cards, sausage filter → 2, empty state shows, sheet total 264 ج,
  cart total 284 ج → 416 ج after qty, empty cart, Escape closes drawer, order code
  `AL-KL0VF`, 0 broken images, 0 console errors.

The "broken images" reported earlier for VANTA and FORM were lazy-load only:
every Unsplash image returns HTTP 200.

## Deployment

- `bun run build` passed for the portfolio.
- Commits pushed: `my-portfolio` `9757ffa` then rebase to `81990db` (bot publish),
  `kebda` `4019494`, `nova` `9d237ce`, `gym` `dc7c61d`.
- Live verification (curl + Playwright): every route returns 200:
  - https://momoh-lang.github.io/my-portfolio/
  - https://momoh-lang.github.io/my-portfolio/labs/{vanta,origin,ivory,form}/
  - https://momoh-lang.github.io/Nova-official-website-/
  - https://momoh-lang.github.io/GYM-BRO-/
  - https://sayyed-kebda-demo.m56038918.workers.dev/

## Blocked

- DEV MASTER: no repository and no public build exist. Recorded as a blocker; not
  invented. The portfolio keeps its typographic "no public link yet" cover for it.

## Not verified

- Firefox, Safari and real phones were not tested. Headless Chromium only.
- Real-device frame rate on low-end phones was not measured.

## Known issues / follow-ups

1. Review the opening and the new labs on a real phone and on Firefox/Safari.
2. Decide whether the 1366 px name should be 0.2 vw smaller (carried over).
3. Add a real 1200×630 raster Open Graph image (still SVG).
4. If a real DEV MASTER build appears, replace the typographic cover with a
   screenshot and a live link.