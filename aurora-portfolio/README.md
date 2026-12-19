# Mohamed Hafez — Portfolio

A cinematic, bilingual (English / Arabic) portfolio for Mohamed Hafez, Web Developer.
Built with **React 18 · Three.js · React Three Fiber · Vite**.

## Quick start

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build
```

## Structure

```
src/
├── App.jsx                    # shell: lazy 3D, scroll progress, WebGL fallback, skip link
├── main.jsx                   # React root
├── i18n.jsx                   # EN/AR dictionary + LanguageProvider (dir + localStorage key "mh-lang")
├── styles.css                 # design system: tokens, type, RTL, reduced motion, breakpoints
├── data/
│   ├── site.js                # profile, links, skill groups
│   └── projects.js            # six concept projects (EN + AR)
├── three/
│   ├── HeroCanvas.jsx         # lazy wrapper for the hero scene
│   ├── HeroScene.jsx          # hero WebGL background
│   └── RainDropScene.jsx      # the rain-drop character
└── components/
    ├── TopBar.jsx             # nav, scrollspy, language toggle, mobile menu
    ├── Hero.jsx               # name, headline, CTAs, stats
    ├── Projects.jsx           # six large project rows + case study panels
    ├── ProjectPreview.jsx     # CSS/DOM UI sketches (no fake screenshots)
    ├── Services.jsx           # services + process + CTA
    ├── Story.jsx              # drop narration: voice/speech synthesis, captions, transcript
    ├── About.jsx              # bio, facts, principles, skills
    └── Contact.jsx            # real contact channels + footer
```

## How to edit

**Add a project** — add an object to `src/data/projects.js`:

```js
{
  id: 'unique-id',
  kind: 'commerce',        // corporate | commerce | education | restaurant | dashboard | ai
  accent: '#79e6da',
  tech: ['React', 'Vite'],
  demoUrl: null,           // only a real URL — the button appears only if set
  repoUrl: null,
  preview: null,           // path to a real screenshot in /public if you have one
  en: { title, tagline, summary, problem, solution, features: [], caseStudy },
  ar: { title, tagline, summary, problem, solution, features: [], caseStudy }
}
```

The section order follows this array. Keep both languages filled.

**Update personal info** — `src/data/site.js` (name, email, WhatsApp, GitHub) and the
matching strings in `src/i18n.jsx`.

**Change a narration line** — `story.lines` in `src/i18n.jsx`. Each line needs `en` and `ar`.
The narration uses the browser speech synthesis API. When the browser has no voice for the
selected language, the captions advance on a timed estimate and the UI says so.

**Change the palette** — CSS variables at the top of `src/styles.css`, mirrored in the
material colours of `src/three/HeroScene.jsx` and `RainDropScene.jsx`.

## Engineering notes

- Three.js is split into its own chunk; the hero scene loads lazily.
- WebGL check with a CSS fallback backdrop.
- `prefers-reduced-motion` respected in CSS and in the 3D scenes.
- RTL/LTR use logical properties; the language choice is saved in `localStorage`.
- SEO: title, description, OpenGraph, Twitter, JSON-LD Person, favicon, OG image.
- No fake clients, testimonials, awards or demo links. All six projects are marked
  "Concept / In development".
