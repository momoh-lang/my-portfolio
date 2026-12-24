import { Suspense, lazy, useEffect, useState } from 'react'
import { hero, marquee, profile } from '../data/content.js'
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

/** Decides between the real simulation and the CSS sky. */
export function HeroStage() {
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
    <div
      className={`hero-stage ${ready ? 'is-ready' : ''} ${live ? '' : 'is-fallback'}`}
      aria-hidden="true"
    >
      <div className="hero-sky" />
      <div className="hero-planet" />
      <div className="hero-vignette" />
      {live && (
        <Suspense fallback={null}>
          <SpaceStage onReady={() => setReady(true)} />
        </Suspense>
      )}
      <div className="hero-grain" />
    </div>
  )
}

export default function Hero() {
  return (
    <section id="home" className="hero">
      <HeroStage />

      <div className="hero-inner">
        <p className="eyebrow hero-eyebrow" data-reveal>
          <span className="dot" />
          {hero.eyebrow} — {profile.role}
        </p>

        <h1 className="hero-title" data-reveal style={{ '--i': 1 }}>
          <span className="line">{hero.headlineTop}</span>
          <span className="line serif">{hero.headlineBottom}</span>
        </h1>

        <div className="hero-foot">
          <p className="hero-intro" data-reveal style={{ '--i': 2 }}>
            {hero.intro}
          </p>

          <div className="hero-actions" data-reveal style={{ '--i': 3 }}>
            <a className="btn btn-solid" href="#work">
              {hero.primaryCta}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </a>
            <a className="btn btn-ghost" href="#contact">
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        <dl className="hero-facts" data-reveal style={{ '--i': 4 }}>
          {hero.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a className="hero-scroll" href="#work" aria-label="Scroll to selected work">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  )
}

export function Marquee() {
  const row = [...marquee, ...marquee]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {row.map((item, index) => (
          <span key={`${item}-${index}`}>
            {item}
            <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}
