# Reference analysis — new TikTok reference

Analysed: 25 December 2026
Source: `1000147933.mp4` (attached to the request), 1060 × 576, 30 fps, 59.37 s.
Secondary source: “Reference study” artifact (the earlier 16 s clip), used only for the
general cinematic tone.
Method: frames extracted with ffmpeg at the timestamps below and inspected one by one.
The recording is a screen capture of a desktop browser. No mobile layout is shown.

The footage is reference material and is not copied into this repository.

## 1. Timeline

| Time | Screen | Observed behaviour |
| --- | --- | --- |
| 0.2 s | Earlier portfolio page with a globe | The browser reloads the page. Only the last visible frame before the reload is shown. |
| 2.0 s | Black viewport | The new page has not painted yet. No spinner, no logo. |
| 3.0–5.5 s | Dark brick wall, purple light | A block letter `M` is assembled from small cubes. The cubes arrive from outside the frame, unevenly, with most of the letter built from the bottom. |
| 6.0 s | The same wall | `M` and `F` stand complete. The camera is closer. The wall is lit from the left edge by a violet rim light. |
| 8.0 s | `MF` | The camera holds. Nothing else is on screen: no title, no progress bar, no browser UI inside the recording. |
| 9.0 s | Light hero | The letters break into loose cubes that fly toward the camera, then the page is a pale cream/lavender hero. |
| 9.5–15 s | Hero | A person stands in the centre. The name “Makarios Faiz” is set very large behind the person. A nav bar sits at the top with four links, a theme control on the left of “Start a project”, and a logo on the left. The lower left holds a short paragraph; the lower right holds two round buttons. |
| 11 s | Hero, cursor on the hand | A small violet sphere appears next to the hand. It follows the cursor area. |
| 13 s | Hero, cursor on the head | A cyan holographic face overlay appears over the portrait: wireframe edges, scanning lines, mechanical plates. |
| 15 s | Hero, cursor away | The portrait is clean again. The overlays are pointer-driven, not a looping video. |
| 17 s | Hero, dark theme | The complete composition turns deep indigo/violet: background, body text, button fill, nav, name colour. The layout does not move. |
| 21 s | Scroll, section two | Large dark contour shapes fill the page. Oversized white text enters from below. |
| 26 s | About | A giant word sits behind the text. Floating 3D icon cards drift in the background. |
| 30 s | Skills | Front-end / back-end / tools / database lists on a dark violet field. A phone and a business card float in 3D at different depths. |
| 34 s | Work intro | A pale lavender field with a giant white “WORK” behind the project panels. |
| 38 s | LEX project | A wide dark-indigo panel with “LEX” at the top left, the category at the top right, a live interface in the middle, a paragraph and two buttons below. |
| 42 s | Hoodis3D project | The next panel overlaps the previous one and starts slightly lower. It has its own teal identity and a 3D product scene. |
| 46 s | MakBook / E-Commerce | Two more panels, each with its own colour and scale. “E-Commerce Platform” is much larger type than the one above it. |
| 50 s | More builds | Smaller cards on a pale green field. Shorter text, smaller previews. |
| 54 s | Education | Two white cards with dates and progress bars, then the page turns dark. |
| 58 s | Contact | Deep purple field, “Start a project”, a mail field, WhatsApp and email buttons, social rows, and the full name in giant gradient type at the bottom. |

## 2. Composition

- **Opening.** A dark stage, one single physical object, one light source. The camera is
  low and slightly to the left. The letter occupies about one third of the frame width
  and is seen with perspective, not flat. The wall is dark brick, not pure black.
- **Hero.** Asymmetric balance: the central figure holds the middle, the name crosses the
  whole width behind it, the copy and actions sit in the two lower corners. The top bar
  is centred, not split into a logo block and a link block.
- **Background.** Large soft organic shapes with concentric contour lines. These read as
  terrain or fabric folds, not as particles or glass cards.
- **Project panels.** Full-width panels, about 85 % of the page width, rounded corners,
  stacked so each new panel covers the lower part of the previous one. They are not a
  grid. Each has one huge name, one category line, one visual and one copy block.
- **Contact.** One dark field, a form-like block, then the name at poster scale.

## 3. Motion

- The intro cubes move on a slow ease-out with a per-cube delay. The letter is readable
  before the camera settles, so the motion is not a hidden transition.
- The camera dollies in slowly and does not orbit far. The wall perspective changes only
  a little.
- The exit is a burst toward the lens, followed by a quick bright frame, then the pale
  hero. There is no cut to black and no spinner.
- The theme change is a soft wash of colour, not an instant variable swap. The recording
  shows the change but not the exact easing; the transition style is **unverified**.
- The hero object reacts to the pointer with holographic overlays. The recording does not
  show how the overlays are built (image, shader or HTML). The visual behaviour is clear;
  the technique is **unverified**.
- The project panels arrive with scroll. The recording does not make it possible to tell
  whether they are sticky, pinned or simply tall sections. **Unverified.** The recreation
  uses sticky stacking because the overlap is visible in the frames.
- Mobile motion is not shown in the recording. **Unverified.**

## 4. Recreation on this site

| Reference element | This site | Technology | Difference |
| --- | --- | --- | --- |
| Voxel `MF` on a brick wall | Voxel `M` on a dark brick wall, 60 instanced cubes, slow camera dolly | Three.js `InstancedMesh`, `CanvasTexture` brick wall, point and rim lights | My initial only, no `F`. The M is assembled from a 5 × 7 grid, two cubes deep. No external model or texture. |
| Cube burst to hero | Cubes fly toward the camera, overlay fades to the hero | Three.js animation + CSS overlay fade | The fade is a soft cream wash, not a white flash. |
| Central portrait with holographic scan | Abstract 3D “identity core”: iridescent torus knot, orbit lines and floating shards that follow the pointer | Three.js, `MeshPhysicalMaterial`, instanced shards | No portrait is invented. The abstract object replaces the person, which changes the centre of the composition. |
| Topographic hero background | Generated contour field (SVG) with three slow-drifting fields | SVG + CSS transforms | Original paths and palette; not a copy of the reference artwork. |
| Very large name behind the subject | “MOHAMED / HAFEZ” at 13 vw, solid first line, outlined second line | CSS, Syne display face | Two lines instead of one, to fit the longer name. |
| Light/dark theme switch | Light cream (default) and deep violet (dark) themes, crossfade via the View Transitions API | CSS custom properties + `startViewTransition` | The reference shows a purple dark theme; that is the dark mode here. There is no separate third theme. |
| Pointer holograms | Object rotation, ring parallax and shard drift follow the pointer | Three.js | No human-body overlays. |
| Stacked project panels | Full-width sticky panels, each with its own colour, huge name, real screenshot, copy and links | CSS sticky, real screenshots | Four real projects, not six invented ones. DEV MASTER has a typographic cover because it has no public build. |
| Contact poster | Full-bleed deep-violet contact with name at poster scale | CSS | Email, WhatsApp and GitHub remain the real channels. |

## 5. Timing used

The opening is designed for **about 3.85 s**, not the 8 s hold in the reference. The
reference spends most of its time on the finished letters; this site shows the build,
holds for about 0.8 s, then leaves.

- 0.00–0.15 s: dark stage, label and thin progress line.
- 0.15–1.60 s: cubes assemble, staggered by index.
- 1.60–2.45 s: hold, camera settles.
- 2.45–3.00 s: cubes burst toward the camera.
- 2.90–3.85 s: the overlay fades, the hero name and copy arrive, then the 3D core
  mounts after the opening canvas is gone.

These timings are a design decision. The reference's exact easing could not be measured
from a 30 fps screen recording.

## 6. What is not verified

- Exact easing curves, camera focal length and light intensities in the reference.
- The theme control's transition implementation.
- Whether the project panels are sticky or just overlap in the scroll.
- Any mobile or tablet behaviour.
- Any audio/visual sync: the clip has speech, but it is not part of the site.
- Exact colour values: the recording is compressed and colour-graded. The palette here is
  original.
