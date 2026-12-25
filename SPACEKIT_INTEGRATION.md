# Spacekit.js integration

Version installed: **0.1.1** (`spacekit.js` in `aurora-portfolio/package.json`).
Verified in `node_modules/spacekit.js/package.json` on 25 December 2026.
Three.js used by the site directly: **0.169.0**.
Spacekit bundles its own Three.js 0.135. This is the reason for the browser warning
“Multiple instances of Three.js being imported”. It is a warning, not an error.

## Where it sits

The simulation is a quiet band between Selected Work and About. It is not a hero and
not a full-page astronomy scene. The band shows:

- a procedural nebula sky;
- one gas planet with a violet atmosphere and a slow axial rotation;
- a framed camera that the visitor can drag a little (no zoom and no pan, so the wheel
  still scrolls the page).

## API used

| Call | Purpose |
| --- | --- |
| `new Spacekit.Simulation(host, options)` | Creates the renderer, scene and camera inside `.space-stage`. |
| `sim.createSkybox({ textureUrl })` | Sets the generated nebula texture as the background. |
| `sim.createSphere('aeon', { textureUrl, radius, position, rotation })` | Adds the planet and its 60 s spin. |
| `sim.getViewer().get3jsCameraControls()` | Drag orbit. Damping on, zoom and pan off, polar angle limited. |
| `sim.renderOnlyInViewport()` | Stops drawing when the canvas leaves the viewport. |
| `sim.stop()` / `sim.start()` | Stops and resumes on tab visibility changes. |
| `sim.getScene()`, `sim.getRenderer()` | Teardown: clear the scene, dispose the renderer, lose the context. |

The API was read from https://typpo.github.io/spacekit/docs/ and the installed package
before use. No API was assumed.

## Architecture

```
SpaceBand.jsx          section, CSS sky, WebGL detection, viewport gate
  └─ SpaceStage.jsx    Spacekit simulation, lazy chunk, teardown
       └─ lib/spaceTextures.js   Canvas 2D nebula and planet textures
```

- `SpaceStage` is loaded with `React.lazy()` and `Suspense`, so its 746 kB chunk
  (196 kB gzip) is a separate file.
- The chunk is requested only when the band comes within 320 px of the viewport
  (`IntersectionObserver`). A visitor who never scrolls that far never downloads it.
- `SpaceBand` checks WebGL support, width ≥ 900 px and `prefers-reduced-motion` before
  it mounts the simulation. Below 900 px, or when motion is reduced, it keeps the
  CSS sky and planet glow. No canvas is created.
- The band is a **second WebGL context** by necessity: Spacekit creates and owns its
  renderer, and its API does not accept an external renderer or context. It is kept
  small, lazy, offscreen-stopped and fully disposed. The hero sculpture and the
  opening scene never run at the same time (the opening context is disposed before
  the sculpture mounts).

## Assets

- No external image or model. `spaceTextures.js` draws the skybox and planet with
  Canvas 2D, so the scene has no texture requests of its own.
- Spacekit's `basePath` is `https://typpo.github.io/spacekit/src/`. The library uses
  it for built-in assets; if that host is blocked the CSS sky stays visible and the
  console warning is caught by the component.
- No audio, no external fonts inside the canvas.

## Lifecycle

1. Band approaches viewport → `inView` true.
2. `SpaceStage` chunk loads.
3. WebGL and motion checks already passed → simulation starts.
4. First frame after 260 ms → `.is-ready` fades the canvas in over the CSS sky.
5. Tab hidden → `sim.stop()`. Tab visible → `sim.start()`.
6. Canvas offscreen → Spacekit's `renderOnlyInViewport()` stops the loop.
7. Unmount → stop, clear scene, dispose renderer, force context loss, remove canvas,
   dispose camera controls, empty the host.

## Performance decisions

- Desktop only (≥ 900 px) and lazy, so the mobile payload and the first load stay light.
- No lights are added. With Spacekit's light path the visible face of the sphere
  rendered almost black, so the planet uses its basic material and reads as a lit gas
  giant. This is deliberate and documented since the first build.
- Camera controls limited to drag; wheel, pinch-zoom and pan are off.
- The nebula and planet are 1024 px Canvas textures generated once.
- No post-processing is added by this site (Spacekit's default bloom stays).

## Compatibility and limits

- Tested in Chromium (desktop and mobile emulation) only. Firefox, Safari and real
  phones are not tested.
- Spacekit 0.1.1 is young; its API may change without notice.
- Two Three.js copies exist (0.135 inside Spacekit, 0.169 for the intro and hero).
  There is no supported way to share one renderer with Spacekit.
- Spacekit logs “Max texture resolution” with `console.info` on startup.
- The planet's bloom can produce a faint dark halo against the nebula.
- The external `basePath` host is a dependency. If it is unreachable, the fallback
  sky is used and the simulation logs a warning.
- Real frame rate on the target i5 / 8 GB laptop was not measured. The scene is a few
  thousand polygons and one texture pair; no profiling was claimed.
