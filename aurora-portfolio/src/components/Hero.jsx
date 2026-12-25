import { useEffect, useRef, useState } from 'react'
import { hero, profile } from '../data/content.js'
import HeroObject from './HeroObject.jsx'
import Topography from './Topography.jsx'

const socials = [
  { label: 'Email', href: profile.links.email },
  { label: 'WhatsApp', href: profile.links.whatsapp },
  { label: 'GitHub', href: profile.links.github, external: true }
]

export default function Hero({ introDone = false }) {
  const heroRef = useRef(null)
  const [objectOn, setObjectOn] = useState(false)

  // Mount the 3D object only after the opening canvas has left, so the two
  // WebGL contexts never overlap.
  useEffect(() => {
    if (!introDone) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = window.setTimeout(() => setObjectOn(true), reduce ? 0 : 1050)
    return () => window.clearTimeout(id)
  }, [introDone])

  useEffect(() => {
    const section = heroRef.current
    if (!section) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let frame = 0
    const update = () => {
      frame = 0
      const y = Math.min(window.scrollY, window.innerHeight)
      section.style.setProperty('--shift', y.toFixed(1))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section id="home" className={`hero hero-v3 ${introDone ? 'is-in' : ''}`} ref={heroRef}>
      <div className="hero-frame">
        <Topography />
        <div className="hero-wash" aria-hidden="true" />

        <div className="hero-meta">
          <span className="hero-available">
            <i aria-hidden="true" />
            Available for work &amp; freelance
          </span>
          <span className="hero-place">Egypt · Remote — 2026</span>
        </div>

        <div className="hero-sculpt" aria-hidden="true">
          {objectOn && <HeroObject />}
        </div>

        <h1 className="hero-display">
          <span className="hd-line">MOHAMED</span>
          <span className="hd-line hd-line--outline">HAFEZ</span>
        </h1>

        <div className="hero-foot">
          <div className="hero-pitch">
            <p className="hero-role">Web developer / creative front-end</p>
            <p className="hero-intro">{hero.intro}</p>
            <ul className="hero-socials" aria-label="Contact links">
              {socials.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="hero-actions">
            <a className="hero-cta hero-cta--solid" href="#work">
              See my work
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </a>
            <a className="hero-cta hero-cta--ghost" href="#contact">Start a project</a>
          </div>
        </div>

        <span className="hero-scroll" aria-hidden="true">
          <i />
          Scroll
        </span>
      </div>
    </section>
  )
}
