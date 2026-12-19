import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLang } from '../i18n.jsx'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

/* Split headline into words for a staggered mask reveal */
function RevealWords({ text, className, delay = 0, play }) {
  const ref = useRef()
  useEffect(() => {
    if (!ref.current || !play) return
    const words = ref.current.querySelectorAll('.word')
    const tween = gsap.fromTo(
      words,
      { yPercent: 115, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1, stagger: 0.05, delay, ease: 'power4.out' }
    )
    return () => tween.kill()
  }, [play, delay, text])

  return (
    <span className={`line ${className || ''}`} ref={ref}>
      {text.split(' ').map((w, i) => (
        <span className="word" key={i}>
          {w}&nbsp;
        </span>
      ))}
    </span>
  )
}

export default function Hero({ play }) {
  const { t } = useLang()
  const reduced = usePrefersReducedMotion()
  const root = useRef()
  const ctaRef = useRef()

  useEffect(() => {
    if (!root.current) return
    const ctx = gsap.context(() => {
      if (!play) return
      gsap.fromTo('[data-hero="kicker"]', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, delay: 0.1, ease: 'power3.out' })
      gsap.fromTo('[data-hero="intro"]', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.75, ease: 'power3.out' })
      gsap.fromTo('[data-hero="actions"] > *', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, delay: 0.95, ease: 'power3.out' })
      gsap.fromTo('[data-hero="meta"]', { opacity: 0 }, { opacity: 1, duration: 1, delay: 1.35 })
      gsap.fromTo('[data-hero="hint"]', { opacity: 0 }, { opacity: 1, duration: 1, delay: 1.6 })
    }, root)
    return () => ctx.revert()
  }, [play])

  /* Magnetic primary CTA (pointer devices only) */
  useEffect(() => {
    const el = ctaRef.current
    if (!el || reduced) return
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      gsap.to(el, { x: dx * 0.2, y: dy * 0.24, duration: 0.4, ease: 'power3.out' })
    }
    const onLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' })
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [reduced])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <section className="hero section" id="home" ref={root}>
      <div className="hero-inner">
        <div className="hero-kicker" data-hero="kicker">
          <span className="dot" />
          <span className="mono">{t.hero.kicker}</span>
        </div>

        <p className="hero-name">{t.hero.name}</p>

        <h1 aria-label={`${t.hero.name} — ${t.hero.headline1} ${t.hero.headline2} ${t.hero.headline3}`}>
          <RevealWords text={t.hero.headline1} play={play} delay={0.2} />
          <RevealWords text={t.hero.headline2} play={play} delay={0.34} className="grad" />
          <RevealWords text={t.hero.headline3} play={play} delay={0.48} />
        </h1>

        <p className="hero-intro" data-hero="intro">
          {t.hero.intro}
        </p>

        <div className="hero-actions" data-hero="actions">
          <button ref={ctaRef} className="btn btn-solid" onClick={() => scrollTo('work')}>
            <span className="label">{t.hero.cta}</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="btn-icon">
              <path d="M5 12h14m0 0l-6-6m6 6l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="btn btn-line" onClick={() => scrollTo('contact')}>
            <span className="label">{t.hero.cta2}</span>
          </button>
          <button className="drop-link" onClick={() => scrollTo('story')} aria-label={t.hero.dropHint}>
            <span className="drop-link-orb" aria-hidden="true" />
            <span className="mono">{t.hero.dropHint}</span>
          </button>
        </div>

        <dl className="hero-meta" data-hero="meta">
          {t.hero.stats.map((s) => (
            <div key={s.label} className="hero-meta-item">
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="scroll-hint" data-hero="hint" aria-hidden="true">
        <span className="mono">{t.hero.scroll}</span>
        <span className="track">
          <span className="runner" />
        </span>
      </div>
    </section>
  )
}
