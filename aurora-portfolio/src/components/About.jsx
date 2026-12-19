import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLang } from '../i18n.jsx'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

export default function About() {
  const { t } = useLang()
  const reduced = usePrefersReducedMotion()
  const root = useRef()

  useEffect(() => {
    if (!root.current) return
    if (reduced) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      const anims = []
      root.current.querySelectorAll('[data-anim]').forEach((el, i) => {
        const a = gsap.fromTo(
          el,
          { opacity: 0, y: 42 },
          {
            opacity: 1, y: 0, duration: 1.05, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
            delay: (i % 3) * 0.08
          }
        )
        anims.push(a)
      })
      return () => anims.forEach((a) => a.scrollTrigger && a.scrollTrigger.kill())
    }, root)
    return () => ctx.revert()
  }, [reduced, t])

  return (
    <section className="about section" id="about" ref={root}>
      <div className="about-grid">
        <div>
          <div className="section-label" data-anim>
            <span className="rule" />
            <span className="mono">{t.about.label}</span>
          </div>
          <h2 data-anim>{t.about.title}</h2>
          <div className="about-bio">
            <p data-anim>{t.about.p1}</p>
            <p data-anim>{t.about.p2}</p>
            <p data-anim>{t.about.p3}</p>
          </div>
          <div className="identity-row">
            {t.about.identity.map((tag) => (
              <span className="identity-chip" key={tag} data-anim>{tag}</span>
            ))}
          </div>
        </div>
        <aside className="skills-card" data-anim aria-label={t.about.skillsTitle}>
          <h3>{t.about.skillsTitle}</h3>
          <ul className="skills-list">
            {t.about.skills.map((s) => (
              <li className="skill" key={s.name} data-anim>
                <span className="skill-name">{s.name}</span>
                <span className="skill-level">{s.level}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
