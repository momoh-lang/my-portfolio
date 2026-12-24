/**
 * Procedural textures for the Spacekit scene.
 * Generated in the browser so the site ships no image assets and makes
 * no external requests for the 3D environment.
 */

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  return canvas
}

function rand(min, max) {
  return min + Math.random() * (max - min)
}

/* Equirectangular nebula sky for the skysphere. */
export function skyboxTexture() {
  const w = 2048
  const h = 1024
  const canvas = makeCanvas(w, h)
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#04030a'
  ctx.fillRect(0, 0, w, h)

  // Soft nebula clouds in the violet family.
  const clouds = 26
  for (let i = 0; i < clouds; i += 1) {
    const x = rand(0, w)
    const y = rand(0, h)
    const r = rand(120, 460)
    const hue = rand(255, 292)
    const g = ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, `hsla(${hue}, 76%, 62%, ${rand(0.05, 0.17).toFixed(3)})`)
    g.addColorStop(0.55, `hsla(${hue}, 70%, 40%, ${rand(0.02, 0.07).toFixed(3)})`)
    g.addColorStop(1, 'hsla(260, 60%, 10%, 0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  }

  // A faint galactic band across the sky.
  ctx.save()
  ctx.translate(w / 2, h / 2)
  ctx.rotate(-0.35)
  const band = ctx.createLinearGradient(0, -190, 0, 190)
  band.addColorStop(0, 'rgba(120, 96, 220, 0)')
  band.addColorStop(0.5, 'rgba(150, 126, 255, 0.16)')
  band.addColorStop(1, 'rgba(120, 96, 220, 0)')
  ctx.fillStyle = band
  ctx.fillRect(-w, -190, w * 2, 380)
  ctx.restore()

  // Stars.
  for (let i = 0; i < 2600; i += 1) {
    const x = Math.random() * w
    const y = Math.random() * h
    const r = Math.random() < 0.92 ? rand(0.4, 1.1) : rand(1.2, 2.2)
    const alpha = rand(0.25, 1)
    const tint = Math.random() < 0.15 ? '180,190,255' : '255,255,255'
    ctx.fillStyle = `rgba(${tint},${alpha.toFixed(2)})`
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
    ctx.fill()
  }

  // A few brighter stars with glow.
  for (let i = 0; i < 26; i += 1) {
    const x = rand(0, w)
    const y = rand(0, h)
    const r = rand(2, 3.6)
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 5)
    g.addColorStop(0, 'rgba(255,255,255,0.95)')
    g.addColorStop(0.35, 'rgba(190,170,255,0.35)')
    g.addColorStop(1, 'rgba(150,120,255,0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(x, y, r * 5, 0, Math.PI * 2)
    ctx.fill()
  }

  return canvas.toDataURL('image/jpeg', 0.86)
}

/* A violet gas planet surface: bands, storms and soft noise. */
export function planetTexture() {
  const w = 1024
  const h = 512
  const canvas = makeCanvas(w, h)
  const ctx = canvas.getContext('2d')

  const base = ctx.createLinearGradient(0, 0, 0, h)
  base.addColorStop(0, '#1a1430')
  base.addColorStop(0.25, '#2b2149')
  base.addColorStop(0.5, '#3a2a63')
  base.addColorStop(0.72, '#241a3d')
  base.addColorStop(1, '#12101f')
  ctx.fillStyle = base
  ctx.fillRect(0, 0, w, h)

  // Latitude bands.
  for (let i = 0; i < 90; i += 1) {
    const y = (i / 90) * h + rand(-6, 6)
    const height = rand(2, 16)
    const light = Math.random() < 0.5
    ctx.fillStyle = light
      ? `rgba(168, 140, 255, ${rand(0.03, 0.12).toFixed(3)})`
      : `rgba(30, 20, 56, ${rand(0.05, 0.16).toFixed(3)})`
    ctx.beginPath()
    ctx.ellipse(rand(0, w), y, rand(w * 0.15, w * 0.5), height, 0, 0, Math.PI * 2)
    ctx.fill()
  }

  // Storms.
  for (let i = 0; i < 16; i += 1) {
    const x = rand(0, w)
    const y = rand(h * 0.15, h * 0.85)
    const rx = rand(20, 90)
    const ry = rx * rand(0.3, 0.55)
    const g = ctx.createRadialGradient(x, y, 0, x, y, rx)
    g.addColorStop(0, `rgba(200, 170, 255, ${rand(0.16, 0.34).toFixed(2)})`)
    g.addColorStop(1, 'rgba(120, 90, 220, 0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
    ctx.fill()
  }

  // Fine grain.
  for (let i = 0; i < 14000; i += 1) {
    ctx.fillStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '10,8,20'},${rand(0.02, 0.07).toFixed(3)})`
    ctx.fillRect(rand(0, w), rand(0, h), 1, 1)
  }

  return canvas.toDataURL('image/jpeg', 0.88)
}
