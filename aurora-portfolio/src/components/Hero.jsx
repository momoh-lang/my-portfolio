import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { useLang } from '../i18n.jsx'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

/* Split headline into words for staggered mask reveal */
function RevealWords({ text, className, delay = 0, play }) {
  const ref = useRef()
  useEffect(() => {
    if (!ref.current) return
    const words = ref.current.querySelectorAll('.word')
    if (!play) return
    gsap.fromTo(
      words,
      { yPercent: 110, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.055, delay, ease: 'power4.out' }
    )
  }, [play, delay, text])
  return (
    <span className={`line ${className || ''}`} ref={ref}>
      {text.split(' ').map((w, i) => (
        <span className="word" key={i}>{w}&nbsp;</span>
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
      if (play) {
        gsap.fromTo('[data-hero="kicker"]', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.15, ease: 'power3.out' })
        gsap.fromTo('[data-hero="intro"]', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.85, ease: 'power3.out' })
        gsap.fromTo('[data-hero="actions"] > *', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, delay: 1.05, ease: 'power3.out' })
        gsap.fromTo('[data-hero="hint"]', { opacity: 0 }, { opacity: 1, duration: 1, delay: 1.6 })
      }
    }, root)
    return () => ctx.revert()
  }, [play])

  /* magnetic CTA */
  useEffect(() => {
    const el = ctaRef.current
    if (!el || reduced) return
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const dx = e.clientX - (r.left + r.width / 2)
      const dy = e.clientY - (r.top + r.height / 2)
      gsap.to(el, { x: dx * 0.28, y: dy * 0.32, duration: 0.4, ease: 'power3.out' })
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
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <section className="hero section" id="home" ref={root}>
      <div className="hero-inner">
        <div className="hero-kicker" data-hero="kicker">
          <span className="dot" />
          <span className="mono">{t.hero.kicker}</span>
        </div>
        <h1 aria-label={[t.hero.headline1, t.hero.headline2, t.hero.headline3].join(' ')}>
          <RevealWords text={t.hero.headline1} play={play} delay={0.25} />
          <RevealWords text={t.hero.headline2} play={play} delay={0.42} className="grad" />
          <RevealWords text={t.hero.headline3} play={play} delay={0.6} />
        </h1>
        <p className="hero-intro" data-hero="intro">{t.hero.intro}</p>
        <div className="hero-actions" data-hero="actions">
          <button ref={ctaRef} className="btn btn-solid" onClick={() => scrollTo('about')}>
            <span className="label">{t.hero.cta}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ position: 'relative', zIndex: 1 }}>
              <path d="M12 5v14m0 0l6-6m-6 6l-6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="btn-ghost" onClick={() => scrollTo('contact')}>{t.nav.contact}</button>
        </div>
      </div>
      <div className="scroll-hint" data-hero="hint">
        <span className="mono">{t.hero.scroll}</span>
        <span className="track"><span className="runner" /></span>
      </div>
    </section>
  )
}
