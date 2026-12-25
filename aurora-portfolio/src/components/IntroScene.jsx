import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/** Cube spacing for the M. The letter is built from two legs and two diagonals. */
const CELL = 0.44

function makeWallTexture() {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  ctx.fillStyle = '#0b0810'
  ctx.fillRect(0, 0, size, size)

  const rows = 8
  const brickH = size / rows
  const brickW = size / 4
  for (let row = 0; row < rows; row += 1) {
    const offset = row % 2 ? -brickW / 2 : 0
    for (let col = -1; col < 5; col += 1) {
      const x = col * brickW + offset + 2
      const y = row * brickH + 2
      const tone = 18 + Math.floor(Math.random() * 9)
      ctx.fillStyle = `rgb(${tone + 6}, ${tone}, ${tone + 12})`
      ctx.fillRect(x, y, brickW - 4, brickH - 4)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.025)'
      ctx.fillRect(x, y, brickW - 4, 2)
    }
  }

  const glow = ctx.createRadialGradient(size * 0.3, size * 0.25, 10, size * 0.4, size * 0.4, size * 0.8)
  glow.addColorStop(0, 'rgba(124, 92, 255, 0.16)')
  glow.addColorStop(1, 'rgba(0, 0, 0, 0.4)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, size, size)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(3, 2)
  return texture
}

function easeOutCubic(t) {
  return 1 - (1 - t) ** 3
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
}

/**
 * The opening object: a real voxel M on a lit brick wall, built with one
 * InstancedMesh. The camera dollies in while the cubes assemble, then the
 * cubes burst toward the lens as the overlay fades to the hero.
 */
export default function IntroScene() {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true })
    } catch {
      return undefined
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8))
    renderer.setSize(host.clientWidth, host.clientHeight)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.15
    renderer.domElement.className = 'intro-canvas'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#0a0710')
    scene.fog = new THREE.Fog('#0a0710', 9, 22)

    const fitDistance = () => {
      const aspect = host.clientWidth / Math.max(1, host.clientHeight)
      // In portrait the camera moves back so the whole M stays in frame.
      return Math.max(10.6, Math.min(13.6, 3.6 / (0.611 * Math.max(aspect, 0.3))))
    }
    let baseZ = fitDistance()
    const camera = new THREE.PerspectiveCamera(34, host.clientWidth / host.clientHeight, 0.1, 100)
    camera.position.set(-0.4, 0.25, baseZ + 1.8)
    camera.lookAt(0, 0.1, 0)

    const wallTexture = makeWallTexture()
    const wall = new THREE.Mesh(
      new THREE.PlaneGeometry(46, 28),
      new THREE.MeshStandardMaterial({
        map: wallTexture,
        color: 0xa291ae,
        roughness: 0.94,
        metalness: 0
      })
    )
    wall.position.set(0, 1.6, -4)
    scene.add(wall)

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(46, 30),
      new THREE.MeshStandardMaterial({ color: 0x0b0810, roughness: 1 })
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -2.4
    scene.add(floor)

    scene.add(new THREE.AmbientLight(0xb6a6d8, 0.8))

    const key = new THREE.DirectionalLight(0xfff2dd, 2.2)
    key.position.set(-5, 4, 6)
    scene.add(key)

    const violet = new THREE.PointLight(0x8b5cff, 42, 18, 2)
    violet.position.set(-3.6, 1.6, 3.2)
    scene.add(violet)

    const rim = new THREE.PointLight(0xb39bff, 30, 20, 2)
    rim.position.set(3.4, 2.2, -2.4)
    scene.add(rim)

    const group = new THREE.Group()
    // Centre the combined M + F letters on the camera axis.
    group.position.set(-1.45, 0, 0)
    scene.add(group)

    const cells = []
    const depths = [-0.24, 0.24]
    for (let y = -1.6; y <= 1.601; y += CELL) {
      ;[-1.05, 1.05].forEach((x) => {
        depths.forEach((z) => cells.push(new THREE.Vector3(x, y, z)))
      })
    }
    for (let i = 0; i <= 14; i += 1) {
      const t = i / 14
      const y = 1.6 - 3.2 * t
      ;[-1.05 + 1.05 * t, 1.05 - 1.05 * t].forEach((x) => {
        depths.forEach((z) => cells.push(new THREE.Vector3(x, y, z)))
      })
    }

    // Letter H, to the right of the M.
    for (let y = -1.6; y <= 1.601; y += CELL) {
      depths.forEach((z) => cells.push(new THREE.Vector3(2.4, y, z)))
      depths.forEach((z) => cells.push(new THREE.Vector3(3.4, y, z)))
    }
    for (let x = 2.4; x <= 3.4 + 0.001; x += CELL) {
      depths.forEach((z) => cells.push(new THREE.Vector3(x, 0.0, z)))
    }

    const extras = 14
    const total = cells.length + extras
    const geometry = new THREE.BoxGeometry(CELL * 0.82, CELL * 0.82, CELL * 0.82)
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.38,
      transparent: true
    })
    const mesh = new THREE.InstancedMesh(geometry, material, total)
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    scene.add(mesh)

    const palette = [
      new THREE.Color('#c9b6ff'),
      new THREE.Color('#8a6bff'),
      new THREE.Color('#e8dfce'),
      new THREE.Color('#9d8cc9')
    ]

    const items = []
    const matrix = new THREE.Matrix4()
    const quaternion = new THREE.Quaternion()
    const scale = new THREE.Vector3(1, 1, 1)

    cells.forEach((target, i) => {
      const start = target.clone().add(
        new THREE.Vector3(
          (Math.random() - 0.5) * 13,
          (Math.random() - 0.5) * 9 + 2,
          5 + Math.random() * 7
        )
      )
      const scatter = target.clone().normalize().multiplyScalar(0.7).add(
        new THREE.Vector3((Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 1.2, 7 + Math.random() * 6)
      )
      items.push({ target, start, scatter, delay: (i % 11) * 0.035 + Math.random() * 0.12, spin: Math.random() * 2 })
      mesh.setColorAt(i, palette[i % palette.length])
    })

    for (let i = 0; i < extras; i += 1) {
      const angle = Math.random() * Math.PI * 2
      const radius = 2.0 + Math.random() * 1.1
      const target = new THREE.Vector3(
        Math.cos(angle) * radius,
        (Math.random() - 0.35) * 2.4,
        Math.sin(angle) * radius * 0.5 - 0.4
      )
      const start = target.clone().add(new THREE.Vector3(
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 12,
        6 + Math.random() * 6
      ))
      const scatter = target.clone().multiplyScalar(0.8).add(
        new THREE.Vector3((Math.random() - 0.5) * 2, (Math.random() - 0.5) * 2, 8 + Math.random() * 7)
      )
      items.push({
        target,
        start,
        scatter,
        delay: Math.random() * 0.55 + 0.1,
        spin: Math.random() * 2
      })
      mesh.setColorAt(cells.length + i, palette[(i + 1) % palette.length])
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true

    const start = performance.now()
    let raf = 0
    let stopped = false

    const tick = () => {
      if (stopped) return
      raf = requestAnimationFrame(tick)
      const t = (performance.now() - start) / 1000
      const dolly = easeInOutCubic(Math.min(1, t / 2.6))

      camera.position.z = baseZ + 1.8 * (1 - dolly)
      camera.position.x = -0.4 + Math.sin(t * 0.5) * 0.08
      camera.lookAt(0, 0.1, 0)
      group.rotation.y = -0.22 + t * 0.04 + Math.sin(t * 0.3) * 0.03
      group.rotation.x = -0.03 + Math.sin(t * 0.4) * 0.015

      const scatterAt = 2.45
      items.forEach((item, i) => {
        const build = easeOutCubic(Math.max(0, Math.min(1, (t - 0.15 - item.delay) / 0.9)))
        const p = item.start.clone().lerp(item.target, build)
        if (t > scatterAt) {
          const d = t - scatterAt
          p.addScaledVector(item.scatter, d * d * 0.85)
        }
        const angle = item.spin * t * 0.35
        quaternion.setFromEuler(new THREE.Euler(angle, angle * 0.7, 0))
        matrix.compose(p, quaternion, scale)
        mesh.setMatrixAt(i, matrix)
      })
      mesh.instanceMatrix.needsUpdate = true

      material.opacity = t > 3.05 ? Math.max(0, 1 - (t - 3.05) / 0.5) : 1

            if (t >= 3.5) {
        stopped = true
        cancelAnimationFrame(raf)
      }
      renderer.render(scene, camera)
    }

    tick()

    const resize = () => {
      const width = host.clientWidth
      const height = host.clientHeight
      if (!width || !height) return
      camera.aspect = width / height
      baseZ = fitDistance()
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    window.addEventListener('resize', resize)

    return () => {
      stopped = true
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      scene.clear()
      geometry.dispose()
      material.dispose()
      wall.geometry.dispose()
      wall.material.dispose()
      floor.geometry.dispose()
      floor.material.dispose()
      wallTexture?.dispose()
      renderer.dispose()
      renderer.forceContextLoss?.()
      renderer.domElement.remove()
    }
  }, [])

  return <div className="intro-scene" ref={hostRef} />
}
