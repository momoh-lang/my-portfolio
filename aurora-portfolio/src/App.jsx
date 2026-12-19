import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import Loader from './components/Loader.jsx'
import TopBar, { ScrollProgress } from './components/TopBar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import { useLang } from './i18n.jsx'
import usePrefersReducedMotion from './hooks/usePrefersReducedMotion.js'

/* 3D is code-split so first paint stays fast */
const HeroScene = lazy(() => import('./three/HeroScene.jsx'))

function webglSupported() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')))
  } catch {
    return false
  }
}

const SECTIONS = [
  { id: 'home' }, { id: 'about' }, { id: 'contact' }
]

export default function App() {
  const { t, lang, isRTL } = useLang()
  const reduced = usePrefersReducedMotion()
  const [ready, setReady] = useState(false)       // loader dismissed
  const [progress, setProgress] = useState(0)     // synthetic boot progress
  const [hasWebGL, setHasWebGL] = useState(true)
  const scrollRef = useRef(0)                      // 0..1 global scroll for the 3D rig
  const progressEl = useRef()

  /* WebGL capability check (once) */
  useEffect(() => {
    setHasWebGL(webglSupported())
  }, [])

  /* Synthetic boot sequence — keeps the cinematic gate deterministic */
  useEffect(() => {
    let raf
    const start = performance.now()
    const tick = () => {
      const elapsed = (performance.now() - start) / 2200
      setProgress(Math.min(100, Math.round(elapsed * 100)))
      if (elapsed < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* Global scroll → normalized ref (read by rAF inside the Canvas) + progress bar */
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = max > 0 ? window.scrollY / max : 0
      if (progressEl.current) progressEl.current.style.transform = `scaleX(${scrollRef.current})`
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  /* Language switch → gentle crossfade (no remount, keeps scroll position) */
  const [fading, setFading] = useState(false)
  useEffect(() => {
    setFading(true)
    const id = setTimeout(() => setFading(false), 520)
    return () => clearTimeout(id)
  }, [lang])

  const onReady = useCallback(() => setReady(true), [])

  return (
    <>
      {!ready && <Loader onReady={onReady} progress={progress} />}
      <ScrollProgress progressRef={progressEl} />
      <TopBar sections={SECTIONS} />
      <a href="#about" className="sr-only">{t.misc.skip}</a>

      <main className={fading ? 'lang-fade' : ''} style={{ opacity: ready ? 1 : 0, transition: 'opacity 0.8s' }}>
        {hasWebGL && !ready ? null : (
          <>
            <div className="hero-canvas" aria-hidden="true">
              {hasWebGL ? (
                <Canvas
                  dpr={[1, 2]}
                  gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
                  camera={{ position: [0, 0, 6.4], fov: 42 }}
                >
                  <Suspense fallback={null}>
                    {ready && <HeroScene scroll={scrollRef} reduced={reduced} />}
                  </Suspense>
                </Canvas>
              ) : (
                <StaticBackdrop />
              )}
            </div>
            <Hero play={ready} />
            <About />
            <Contact />
          </>
        )}
      </main>
    </>
  )
}

/* CSS-only aurora gradient fallback when WebGL is unavailable */
function StaticBackdrop() {
  const { t } = useLang()
  return (
    <div
      style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background:
          'radial-gradient(60% 50% at 72% 40%, rgba(124,231,255,0.14), transparent 70%),' +
          'radial-gradient(55% 45% at 75% 60%, rgba(167,139,250,0.14), transparent 70%),' +
          '#050608'
      }}
      role="status"
      aria-label={t.misc.webglNote}
    />
  )
}
