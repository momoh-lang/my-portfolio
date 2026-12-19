# Portfolio Update Report

Date: 19 December 2026
Project: `aurora-portfolio/` — Mohamed Hafez portfolio
Branch: `main`

## What changed

The old template (identity "Noor Rahman") was replaced with a complete portfolio for
Mohamed Hafez, Web Developer.

**New sections**

1. **Hero** — real name, headline "I build modern web products that earn trust.",
   intro, three actions (View my work, Let's talk, Meet the drop), three facts.
2. **Work** — six concept projects, each in a large alternating row with a hand-built
   UI sketch, "Concept / In development" badge, tech chips, status, and an inline
   case study (problem, solution, features, tech, status).
3. **Services** — six service cards, a five-step process, and an inline call to action.
4. **Story** — the rain-drop character. The drop narrates a seven-line story in
   English or Arabic, with captions, progress dots, play / pause / replay, a transcript
   toggle and a note when the browser has no matching voice.
5. **About** — bio, facts, working principles and skills grouped by area, with honest
   levels: working, learning, exploring.
6. **Contact** — real email, WhatsApp and GitHub links, CTA band, footer.

**Removed**

- The blocking preloader (`Loader.jsx`). Content is never gated.
- All template identity: name, bio, contact details, social links, JSON-LD, meta tags.
- Fake demo buttons: a "View live demo" button only renders when `demoUrl` is set.

**Identity and SEO**

- Title, description, OpenGraph, Twitter card and JSON-LD Person all use Mohamed Hafez.
- Real contacts: `m56038918@gmail.com`, WhatsApp `201117768725`, GitHub `momoh-lang`.
- New `public/favicon.svg` (water drop) and `public/og-image.svg`.

**Design**

- Palette: aqua `#79e6da`, mist `#b7c4ff`, sand `#e7c9a1` on obsidian `#060709`.
- Type: Space Grotesk, Instrument Serif for italic accents, IBM Plex Sans Arabic,
  JetBrains Mono for labels.
- Full EN/AR switching with RTL flip, saved in `localStorage` (`mh-lang`).

**Performance and access**

- Three.js is a separate chunk; the hero scene loads lazily. Main app chunk is
  about 319 kB (115 kB gzip); the 3D chunk is about 815 kB (221 kB gzip).
- WebGL check with a CSS backdrop and a static drop illustration as fallback.
- `prefers-reduced-motion` respected in CSS and in both 3D scenes.
- Skip link, focus styles, `aria` labels, keyboard-closable mobile menu.

## Completed

- Full rebuild of all six sections with EN/AR copy.
- Six project entries in `src/data/projects.js`.
- Rain-drop narration with captions, transcript and language choice.
- Responsive layout at 1440, 1024, 768, 390 and 360 px.
- Production build passes.
- Browser test suite passes (see results).
- `.gitignore` added (`node_modules`, `.vite`, logs).
- `README.md` rewritten with edit instructions.
- Old root scaffold removed (see the commit).

## Unfinished

- No real project screenshots or live links. All six projects are concepts, so the
  previews are CSS UI sketches and `demoUrl` / `repoUrl` / `preview` are `null`.
- No recorded narration audio. Narration uses the browser speech synthesis API.
  Browsers without an Arabic voice show timed captions instead and say so.

## Known issues

- The top bar hides when you scroll down and returns when you scroll up. This is by
  design, but it means the language switch is not reachable mid-page until you scroll
  up a little.
- Speech quality depends on the voices installed on the visitor's device. Some mobile
  browsers stop speech if the tab goes to the background.
- `dist/` is committed (it was committed in the original repo). If you move to
  automatic deploys, remove it from git and build in CI.
- The 3D chunk is large (about 815 kB raw) and downloads only when a WebGL scene loads.

## Build and test results

Command: `npm run build` (run with Bun on this machine) — passed.

```
dist/index.html                                  2.94 kB │ gzip:   1.11 kB
dist/assets/index-Ch4-Cjkk.css                  40.23 kB │ gzip:   8.76 kB
dist/assets/RainDropScene-CKZ9YGe5.js            4.85 kB │ gzip:   2.00 kB
dist/assets/HeroCanvas-BtFdNEOt.js               6.32 kB │ gzip:   2.40 kB
dist/assets/index-Dbo7hJ2_.js                  319.04 kB │ gzip: 114.64 kB
dist/assets/react-three-fiber.esm-Drz96c-7.js  814.84 kB │ gzip: 220.66 kB
```

Browser checks (Playwright, Chromium, production build on `127.0.0.1:4173`) — **38 of 38 passed**:

- English is the default; `lang="en"`, `dir="ltr"`.
- Six project rows; case study opens, sets `aria-expanded` and closes.
- Navigation scrolls to each section.
- Narration starts, captions change and advance, pause shows "Resume", replay restarts
  at line 1, transcript opens.
- Language toggle flips `dir` to `rtl`, translates the nav, and the choice survives a reload.
- Switching back to English works.
- Real email, WhatsApp and GitHub links are present; the page contains no "Noor Rahman" text.
- No console errors, page errors or HTTP errors.
- No horizontal overflow at 1440, 1024, 768, 390 or 360 px.
- Mobile menu opens, closes with Escape, and its links scroll.
- Reduced motion: content is visible, no errors.
- WebGL disabled: hero renders, static drop and fallback note show, no errors.

## How to update

**Add or change a project** — edit `src/data/projects.js`. Every entry needs `id`,
`kind`, `accent`, `tech`, `demoUrl`, `repoUrl`, `preview`, and `en` / `ar` copy
(`title`, `tagline`, `summary`, `problem`, `solution`, `features`, `caseStudy`).
Set `preview` to a real image path in `/public` when you have a screenshot. Set
`demoUrl` only when a live site exists.

**Update personal info** — `src/data/site.js` holds the name, email, WhatsApp number and
links. The rest of the copy is in `src/i18n.jsx`.

**Change the narration** — edit `story.lines` in `src/i18n.jsx` (English and Arabic
arrays). To add recorded audio instead of speech synthesis, place the files in
`/public` and play them from `src/components/Story.jsx`.

**Change the colours** — CSS variables at the top of `src/styles.css`, mirrored in
`src/three/HeroScene.jsx` and `src/three/RainDropScene.jsx`.

## How to run

```bash
cd aurora-portfolio
npm install
npm run dev       # development
npm run build     # production build
npm run preview   # preview the build
```
