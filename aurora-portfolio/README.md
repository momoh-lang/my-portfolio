# Noor Rahman — Aurora Portfolio

A cinematic, bilingual (English/Arabic) 3D portfolio for a creative web developer.
Built with **React 18 · Three.js · React Three Fiber · GSAP/ScrollTrigger · Vite**.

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
├── App.jsx                  # shell: loader gate, lazy 3D, scroll wiring, WebGL fallback
├── main.jsx                 # React root
├── i18n.jsx                 # bilingual dictionary (EN/AR) + LanguageProvider (dir + localStorage)
├── styles.css               # design system: tokens, typography, RTL-aware layout, reduced-motion
├── three/HeroScene.jsx      # WebGL scene: shader core, instanced orbit ring, GPU dust, camera rig
├── components/
│   ├── Loader.jsx           # cinematic preloader with progress + Enter gate
│   ├── TopBar.jsx           # brand mark, scrollspy nav, language toggle, scroll progress
│   ├── Hero.jsx             # masked word reveals, magnetic CTA
│   ├── About.jsx            # bio + ScrollTrigger reveals + skills card
│   └── Contact.jsx          # channel cards (Email/WhatsApp/LinkedIn/GitHub) + footer
└── hooks/usePrefersReducedMotion.js
```

## Customization

- **Contact details** — edit `LINKS` in `src/components/Contact.jsx` and the `channels`
  entries in `src/i18n.jsx` (both languages).
- **Brand name / bio / skills** — all copy lives in `src/i18n.jsx`.
- **Palette** — CSS variables at the top of `src/styles.css`
  (`--cyan`, `--violet`, `--bg`), mirrored in `HeroScene.jsx` uniforms.
- **3D tuning** — displacement amplitude, orbit count, dust density, camera
  dolly are all top-of-file constants in `src/three/HeroScene.jsx`.

## Engineering notes

- 3D scene is code-split and only mounts after the loader is dismissed.
- WebGL capability check with a CSS aurora fallback (no broken page).
- `prefers-reduced-motion` respected in CSS, GSAP and the 3D rig.
- RTL/LTR fully logical-property based (`inset-inline`, `translateX` mirroring).
- SEO: meta description, OpenGraph, JSON-LD Person schema, semantic HTML,
  skip-link, `aria` labels.
