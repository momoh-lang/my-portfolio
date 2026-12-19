import React, { Suspense, lazy, useEffect, useRef, useState } from 'react'
import TopBar, { ScrollProgress } from './components/TopBar.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Services from './components/Services.jsx'
import Story from './components/Story.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import { useLang } from './i18n.jsx'
import usePrefersReducedMotion from './hooks/usePrefersReducedMotion.js'

/* 3D is code-split so the first paint stays fast */
const HeroCanvas = lazy(() => import('./three/HeroCanvas.jsx'))

function webglSupported() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')))
  } catch {
    return false
  }
}

const SECTIONS = [
  { id: 'home' },
  { id: 'work' },
  { id: 'services' },
  { id: 'story' },
  { id: 'about' },
  { id: 'contact' }
]

export default function App() {
  const { lang, t } = useLang()
  const reduced = usePrefersReducedMotion()
  const [mounted, setMounted] = useState(false)
  const [hasWebGL] = useState(() => webglSupported())
  const scrollRef = useRef(0)
  const progressEl = useRef()

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(id)
  }, [])

  /* Global scroll → normalized ref for the 3D rig + top progress line */
  useEffect(() => {
    let ticking = false
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      scrollRef.current = max > 0 ? window.scrollY / max : 0
      if (progressEl.current) progressEl.current.style.transform = `scaleX(${scrollRef.current})`
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  /* Language switch → gentle crossfade, no remount */
  const [fading, setFading] = useState(false)
  useEffect(() => {
    setFading(true)
    const id = setTimeout(() => setFading(false), 420)
    return () => clearTimeout(id)
  }, [lang])

  return (
    <>
      <ScrollProgress progressRef={progressEl} />
      <TopBar sections={SECTIONS} />
      <a href="#work" className="skip-link">
        {t.misc.skip}
      </a>

      <main className={fading ? 'lang-fade' : ''}>
        <div className="hero-canvas" aria-hidden="true">
          {hasWebGL ? (
            <Suspense fallback={<StaticBackdrop />}>
              {mounted && <HeroCanvas scroll={scrollRef} reduced={reduced} />}
            </Suspense>
          ) : (
            <StaticBackdrop />
          )}
        </div>

        <Hero play={mounted} />
        <Projects />
        <Services />
        <Story hasWebGL={hasWebGL} />
        <About />
        <Contact />
      </main>
    </>
  )
}

/* CSS-only aurora fallback when WebGL is unavailable */
function StaticBackdrop() {
  const { t } = useLang()
  return <div className="static-backdrop" role="status" aria-label={t.misc.webglNote} />
}
