# Mohamed Hafez — Portfolio

A cinematic, space-inspired portfolio for Mohamed Hafez, Web Developer.
Built with **React 18 · Spacekit.js · Vite**.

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
├── App.jsx                 # shell: loader, cursor, nav, sections, scroll reveal
├── main.jsx                # React root
├── styles.css              # design system: tokens, type, layout, motion, breakpoints
├── data/content.js         # every word and link on the site
├── lib/spaceTextures.js    # procedural skybox + planet textures (no image assets)
├── space/SpaceStage.jsx    # Spacekit.js simulation (lazy, desktop only)
├── hooks/                  # reduced motion, scroll reveal, active section
└── components/
    ├── Nav.jsx             # fixed nav, scrollspy, mobile panel
    ├── Hero.jsx            # hero copy + stage + marquee
    ├── Work.jsx            # six large concept projects
    ├── ConceptFrame.jsx    # markup mock-ups used inside project frames
    ├── About.jsx           # bio, facts, principles
    ├── Services.jsx        # five services
    ├── Tech.jsx            # interactive technology orbit
    ├── Contact.jsx         # email, WhatsApp, GitHub + footer
    ├── Loader.jsx          # short entry transition
    └── Cursor.jsx          # pointer dot for fine-pointer devices
```

## How to edit

- **Text and links** live in `src/data/content.js`.
- **Colours and type** are CSS variables at the top of `src/styles.css`.
- **The 3D scene** is `src/space/SpaceStage.jsx`; its textures are generated in
  `src/lib/spaceTextures.js`, so the site makes no external asset requests.
- **Projects** are entries in the `projects` array. They are all concepts. When a real
  build and a live URL exist, set `demoUrl` on that entry and add a link in `Work.jsx`.

## Engineering notes

- Spacekit.js is its own chunk (about 196 kB gzip) and loads only on wide screens with
  WebGL and without reduced-motion.
- Narrow screens, reduced motion and browsers without WebGL get a CSS sky and planet,
  so the hero never depends on the 3D engine.
- The simulation stops when the tab is hidden and renders only while in the viewport.
- `prefers-reduced-motion` is respected in CSS and in the scene choice.
- No fake clients, testimonials or demo links. Every project is labelled “Concept”.
