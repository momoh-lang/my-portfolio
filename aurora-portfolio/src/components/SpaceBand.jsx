import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

const SpaceStage = lazy(() => import('../space/SpaceStage.jsx'))

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

/** A small, quiet Spacekit window. Decorative, never the main visual. */
export default function SpaceBand() {
  const reduced = usePrefersReducedMotion()
  const [webgl] = useState(hasWebGL)
  const [wide, setWide] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 900px)').matches
  )
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 900px)')
    const onChange = () => setWide(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  const live = webgl && wide && !reduced

  return (
    <section className="band" aria-label="A small space experiment">
      <div className={`band-media ${ready ? 'is-ready' : ''}`} aria-hidden="true">
        <div className="band-sky" />
        {live && (
          <Suspense fallback={null}>
            <SpaceStage onReady={() => setReady(true)} />
          </Suspense>
        )}
      </div>

      <div className="band-copy" data-reveal>
        <p className="label">( Experiment )</p>
        <p className="band-text">
          A real-time space scene, drawn in the browser with Spacekit.js. Small on purpose.
        </p>
      </div>
    </section>
  )
}
