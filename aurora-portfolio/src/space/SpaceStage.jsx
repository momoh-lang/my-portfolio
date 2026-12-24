import { useEffect, useRef } from 'react'
import * as Spacekit from 'spacekit.js'
import { planetTexture, skyboxTexture } from '../lib/spaceTextures.js'

/**
 * Spacekit.js simulation: nebula sky, one gas planet with a violet atmosphere,
 * a key light and a drifting camera. Loaded as a separate chunk.
 */
export default function SpaceStage({ onReady }) {
  const hostRef = useRef(null)
  const readyRef = useRef(onReady)

  useEffect(() => {
    readyRef.current = onReady
  }, [onReady])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined

    let sim = null
    let controls = null
    let visible = true

    try {
      sim = new Spacekit.Simulation(host, {
        basePath: 'https://typpo.github.io/spacekit/src/',
        startPaused: false,
        jdPerSecond: 0.25,
        camera: {
          initialPosition: [-2.4, 0.9, 5.6],
          enableDrift: false
        }
      })

      controls = sim.getViewer().get3jsCameraControls()
      controls.enableZoom = false
      controls.enablePan = false
      controls.enableDamping = true
      controls.dampingFactor = 0.06
      controls.rotateSpeed = 0.32
      controls.minPolarAngle = 1.0
      controls.maxPolarAngle = 2.0

      sim.createSkybox({ textureUrl: skyboxTexture() })

      sim.createSphere('aeon', {
        textureUrl: planetTexture(),
        radius: 1.62,
        position: [1.35, -0.15, 0],
        rotation: { enable: true, period: 60, speed: 0.6 },
        atmosphere: {
          enable: false,
          color: 0x9d7bff,
          innerSizeRatio: 0.05,
          outerSizeRatio: 0.24
        }
      })

      sim.renderOnlyInViewport()

      const onVisibility = () => {
        if (!sim) return
        if (document.hidden) sim.stop()
        else sim.start()
      }
      document.addEventListener('visibilitychange', onVisibility)

      // Report readiness after the first frame lands.
      const timer = window.setTimeout(() => readyRef.current?.(), 260)
      host.dataset.spaceReady = 'true'

      return () => {
        window.clearTimeout(timer)
        document.removeEventListener('visibilitychange', onVisibility)
        try {
          sim.stop()
          sim.getScene().clear()
          const renderer = sim.getRenderer()
          renderer.dispose()
          renderer.forceContextLoss?.()
          renderer.domElement.remove()
        } catch {
          /* nothing to clean */
        }
        if (controls) controls.dispose()
        if (host) host.replaceChildren()
        void visible
      }
    } catch (error) {
      // No WebGL context, blocked driver or a failed asset: keep the CSS sky.
      console.warn('Space simulation unavailable:', error)
      readyRef.current?.()
      return () => {
        if (host) host.replaceChildren()
      }
    }
  }, [])

  return <div className="space-stage" ref={hostRef} aria-hidden="true" />
}
