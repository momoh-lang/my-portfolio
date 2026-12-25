import { useMemo } from 'react'

function ringPath(cx, cy, radius, wobble, seed) {
  const points = 72
  const coords = []
  for (let i = 0; i < points; i += 1) {
    const a = (i / points) * Math.PI * 2
    const r =
      radius +
      Math.sin(a * 3 + seed) * wobble +
      Math.cos(a * 5 + seed * 1.7) * wobble * 0.52 +
      Math.sin(a * 2 + seed * 0.6) * wobble * 0.7
    coords.push(`${(cx + Math.cos(a) * r * 1.25).toFixed(1)},${(cy + Math.sin(a) * r * 0.82).toFixed(1)}`)
  }
  return `M${coords.join('L')}Z`
}

const FIELDS = [
  { cx: 280, cy: 250, base: 70, grow: 38, rings: 10, wobble: 28, seed: 1.4 },
  { cx: 1180, cy: 300, base: 90, grow: 42, rings: 9, wobble: 34, seed: 4.1 },
  { cx: 730, cy: 820, base: 110, grow: 46, rings: 9, wobble: 30, seed: 2.2 }
]

/** Generated contour field: three organic terrains, drawn as SVG lines. */
export default function Topography() {
  const fields = useMemo(
    () =>
      FIELDS.map((field) => ({
        fill: ringPath(field.cx, field.cy, field.base, field.wobble, field.seed),
        rings: Array.from({ length: field.rings }, (_, i) =>
          ringPath(
            field.cx,
            field.cy,
            field.base + i * field.grow,
            field.wobble,
            field.seed + i * 0.12
          )
        )
      })),
    []
  )

  return (
    <svg
      className="topo"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {fields.map((field, index) => (
        <g className={`topo-field topo-field--${index}`} key={index}>
          <path className="topo-fill" d={field.fill} />
          {field.rings.map((d, i) => (
            <path className="topo-ring" d={d} key={i} />
          ))}
        </g>
      ))}
    </svg>
  )
}
