import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

/**
 * Abstract identity core: an iridescent knot, three orbit lines and a halo of
 * shards. It turns toward the pointer and pauses when it leaves the viewport.
 * This replaces a portrait: no invented face.
 */
export default function HeroObject() {
  const hostRef = useRef(null)
  const [failed, setFailed] = useState(false)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      setFailed(true)
      return undefined
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7))
    renderer.setSize(host.clientWidth || 480, host.clientHeight || 480)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.setClearColor(0x000000, 0)
    renderer.domElement.className = 'sculpt-canvas'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50)
    camera.position.set(0, 0, 6.4)

    const ambient = new THREE.AmbientLight(0xd9ccff, 1.5)
    scene.add(ambient)

    const key = new THREE.DirectionalLight(0xfff4e2, 3.2)
    key.position.set(-3.5, 4, 5)
    scene.add(key)

    const cool = new THREE.PointLight(0x7b5cff, 46, 16, 2)
    cool.position.set(-3.4, 1.6, 2.6)
    scene.add(cool)

    const rim = new THREE.PointLight(0xd6c4ff, 26, 14, 2)
    rim.position.set(3.2, -1.4, 1.8)
    scene.add(rim)

    const group = new THREE.Group()
    scene.add(group)

    const knotGeometry = new THREE.TorusKnotGeometry(1.02, 0.31, 220, 36, 2, 3)
    const knotMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x7a5bff,
      metalness: 0.82,
      roughness: 0.2,
      clearcoat: 1,
      clearcoatRoughness: 0.16,
      iridescence: 1,
      iridescenceIOR: 1.4,
      sheen: 1,
      sheenColor: new THREE.Color(0xc9b6ff)
    })
    const knot = new THREE.Mesh(knotGeometry, knotMaterial)
    group.add(knot)

    const ringMaterials = []
    const rings = [2.0, 2.28, 2.62].map((radius, index) => {
      const material = new THREE.MeshBasicMaterial({
        color: index === 1 ? 0x8f72ff : 0x3a2c5c,
        transparent: true,
        opacity: index === 1 ? 0.55 : 0.28
      })
      ringMaterials.push(material)
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.006, 4, 190), material)
      ring.rotation.set(1.16 + index * 0.18, 0.4 - index * 0.22, index * 0.3)
      group.add(ring)
      return ring
    })

    const shardCount = 26
    const shardGeometry = new THREE.IcosahedronGeometry(0.055, 0)
    const shardMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4c1ff,
      metalness: 0.65,
      roughness: 0.3
    })
    const shards = new THREE.InstancedMesh(shardGeometry, shardMaterial, shardCount)
    const shardData = Array.from({ length: shardCount }, (_, i) => {
      const angle = (i / shardCount) * Math.PI * 2
      return {
        angle,
        radius: 2.0 + Math.random() * 0.9,
        y: (Math.random() - 0.5) * 2.1,
        speed: 0.06 + Math.random() * 0.1,
        scale: 0.6 + Math.random() * 1.5
      }
    })
    group.add(shards)

    const matrix = new THREE.Matrix4()
    const quaternion = new THREE.Quaternion()
    const scaleVec = new THREE.Vector3()
    const position = new THREE.Vector3()

    const applyTheme = () => {
      const dark = document.documentElement.dataset.theme === 'dark'
      key.color.set(dark ? 0xdcd2ff : 0xfff4e2)
      key.intensity = dark ? 2.6 : 3.2
      ambient.intensity = dark ? 1.15 : 1.5
      rim.color.set(dark ? 0x7c5cff : 0xd6c4ff)
    }
    applyTheme()
    const themeObserver = new MutationObserver(applyTheme)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    let pointerX = 0
    let pointerY = 0
    let targetX = 0
    let targetY = 0
    let running = true
    let visible = true
    let raf = 0
    const clock = new THREE.Clock()

    const onPointer = (event) => {
      pointerX = event.clientX / window.innerWidth - 0.5
      pointerY = event.clientY / window.innerHeight - 0.5
    }

    const renderFrame = (t) => {
      group.rotation.x += (targetX - group.rotation.x) * 0.05
      group.rotation.y += (targetY - group.rotation.y) * 0.05
      knot.rotation.z = t * 0.09
      rings.forEach((ring, index) => {
        ring.rotation.z = index * 0.3 + t * (0.03 + index * 0.012)
      })
      shardData.forEach((shard, index) => {
        const a = shard.angle + t * shard.speed
        position.set(Math.cos(a) * shard.radius, shard.y + Math.sin(t * 0.4 + index) * 0.08, Math.sin(a) * shard.radius * 0.72)
        quaternion.setFromEuler(new THREE.Euler(t * shard.speed * 2, a, 0))
        scaleVec.setScalar(shard.scale)
        matrix.compose(position, quaternion, scaleVec)
        shards.setMatrixAt(index, matrix)
      })
      shards.instanceMatrix.needsUpdate = true
      renderer.render(scene, camera)
    }

    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!running || !visible) return
      targetX = pointerY * 0.34
      targetY = pointerX * 0.6
      renderFrame(clock.getElapsedTime())
    }

    if (reduced) {
      renderFrame(0)
    } else {
      loop()
    }

    const onVisibility = () => {
      visible = !document.hidden
    }
    document.addEventListener('visibilitychange', onVisibility)

    let observer
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          running = entries.some((entry) => entry.isIntersecting)
        },
        { threshold: 0.05 }
      )
      observer.observe(host)
    }

    if (!reduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      window.addEventListener('pointermove', onPointer, { passive: true })
    }

    const resize = () => {
      const width = host.clientWidth
      const height = host.clientHeight
      if (!width || !height) return
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)

    return () => {
      cancelAnimationFrame(raf)
      resizeObserver.disconnect()
      observer?.disconnect()
      themeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onPointer)
      scene.traverse((node) => {
        if (node.isMesh) {
          node.geometry.dispose()
          if (Array.isArray(node.material)) node.material.forEach((m) => m.dispose())
          else node.material.dispose()
        }
      })
      knotGeometry.dispose()
      knotMaterial.dispose()
      ringMaterials.forEach((material) => material.dispose())
      shardGeometry.dispose()
      shardMaterial.dispose()
      renderer.dispose()
      renderer.forceContextLoss?.()
      renderer.domElement.remove()
    }
  }, [reduced])

  if (failed) {
    return (
      <div className="sculpt-fallback" aria-hidden="true">
        <span>MH</span>
      </div>
    )
  }

  return <div className="sculpt-host" ref={hostRef} aria-hidden="true" />
}
