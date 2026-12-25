import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'

// Three.js only lives in the intro, so split it into its own chunk to keep
// the main bundle (and the first paint) small.
const IntroScene = lazy(() => import('./IntroScene.jsx'))

/**
 * A real voxel M assembles on a dark wall, then the cubes break toward the
 * camera and the overlay fades into the hero. Reduced motion skips it.
 */
export default function Loader({ onDone }) {
  const [gone, setGone] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const finished = useRef(false)
  const doneRef = useRef(onDone)

  useEffect(() => {
    doneRef.current = onDone
  }, [onDone])

  const finish = useCallback(() => {
    if (finished.current) return
    finished.current = true
    doneRef.current?.()
    setLeaving(true)
    try {
      sessionStorage.setItem('mh-intro', '1')
    } catch {
      /* storage can be blocked; the stage still closes */
    }
    window.setTimeout(() => setGone(true), 950)
  }, [])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      finished.current = true
      setGone(true)
      const id = requestAnimationFrame(() => doneRef.current?.())
      return () => cancelAnimationFrame(id)
    }
    // The stage has a fixed length, so the hero timing never depends on a
    // scene frame, a slow texture or a background tab.
    const timer = window.setTimeout(finish, 2900)
    return () => window.clearTimeout(timer)
  }, [finish])

  if (gone) return null

  return (
    <div className={`intro ${leaving ? 'is-leaving' : ''}`} aria-hidden="true">
      <Suspense fallback={null}>
        <IntroScene />
      </Suspense>
      <div className="intro-ui">
        <span className="intro-mark">MH</span>
        <span className="intro-year">Portfolio — 2026</span>
      </div>
      <div className="intro-hint">
        <span>Building the room</span>
        <i><b /></i>
      </div>
    </div>
  )
}
