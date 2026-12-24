# Mohamed Hafez — Portfolio

A cinematic portfolio for Mohamed Hafez, Web Developer.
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
    ├── Nav.jsx             # compact top bar + mobile panel
    ├── Hero.jsx            # room photo, signature, giant name, CTAs
    ├── Work.jsx            # six editorial case studies
    ├── ConceptFrame.jsx    # markup mock-ups used inside project frames
    ├── SpaceBand.jsx       # small Spacekit window between sections
    ├── About.jsx           # role type, bio, facts, principles, photo
    ├── Services.jsx        # numbered services with sub-lists
    ├── Tech.jsx            # compact technology table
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

- The hero is a photograph (`public/hero-room.jpg`); the name, signature and controls
  are real DOM elements over it.
- Spacekit.js is its own chunk (about 196 kB gzip), used only in the small band between
  Projects and About, and only on wide screens with WebGL and without reduced-motion.
- Narrow screens, reduced motion and browsers without WebGL get a CSS sky in that band,
  so nothing on the page depends on the 3D engine.
- The simulation stops when the tab is hidden and renders only while in the viewport.
- `prefers-reduced-motion` is respected in CSS and in the scene choice.
- No fake clients, testimonials or demo links. Every project is labelled “Concept”.

## Relay test client (opt-in)

`scripts/relay-test.mjs` sends one synthetic prompt through
[Relay](https://trynavix.com/docs) to check the routed model and cost. It is never
part of the site build and does not run on its own.

When you run it, Relay receives the synthetic prompt and your provider API key
(`OPENAI_API_KEY` or `ANTHROPIC_API_KEY`), which Relay forwards unchanged. Use a
dedicated, restricted provider test key for this single request. Existing agent
settings and credentials are not read or changed.

```powershell
$env:RELAY_KEY = '<relay key from https://trynavix.com/dashboard>'
$env:OPENAI_API_KEY = '<dedicated provider test key>'
npm run relay:test
```

For the Anthropic route, set `$env:ANTHROPIC_API_KEY` instead. See `.env.example`
for optional overrides. After the run, check the routed model and cost of the
request in the Relay dashboard. The script prints no keys.
