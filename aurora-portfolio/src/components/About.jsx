import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLang } from '../i18n.jsx'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

export default function About() {
  const { t, skills } = useLang()
  const reduced = usePrefersReducedMotion()
  const root = useRef()

  useEffect(() => {
    if (!root.current || reduced) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      root.current.querySelectorAll('[data-anim]').forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 34 },
          {
            opacity: 1, y: 0, duration: 0.95, ease: 'power3.out',
            delay: (i % 3) * 0.06,
            scrollTrigger: { trigger: el, start: 'top 90%', once: true }
          }
        )
      })
    }, root)
    return () => ctx.revert()
  }, [reduced, t])

  return (
    <section className="about section" id="about" ref={root}>
      <div className="section-label" data-anim>
        <span className="rule" />
        <span className="mono">{t.about.label}</span>
      </div>
      <h2 data-anim>{t.about.title}</h2>

      <div className="about-grid">
        <div className="about-story">
          <p data-anim className="about-lead">{t.about.bio1}</p>
          <p data-anim>{t.about.bio2}</p>
          <p data-anim>{t.about.bio3}</p>
          <p data-anim>{t.about.bio4}</p>
          <p data-anim>{t.about.bio5}</p>
          <p data-anim className="about-close">{t.about.bio6}</p>
        </div>

        <aside className="about-aside">
          <div className="facts" data-anim>
            <h3 className="mono">{t.about.factsTitle}</h3>
            <dl>
              {t.about.facts.map((f) => (
                <div className="fact" key={f.key}>
                  <dt>{f.key}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="principles" data-anim>
            <h3 className="mono">{t.about.principlesTitle}</h3>
            <ul>
              {t.about.principles.map((p) => (
                <li key={p}>
                  <span className="tick" aria-hidden="true">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                      <path d="M4 12.5l5 5L20 6.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <div className="skills-block">
        <div className="skills-head" data-anim>
          <h3>{t.about.skillsTitle}</h3>
          <p>{t.about.skillsSub}</p>
        </div>
        <div className="skills-grid">
          {skills.map((group) => (
            <div className="skill-group" key={group.key} data-anim>
              <h4 className="mono">{t.about.skillsGroups[group.key]}</h4>
              <ul>
                {group.items.map((s) => (
                  <li key={s.name} className="skill-row">
                    <span>{s.name}</span>
                    <span className={`level level-${s.level}`}>{t.about.skillLevels[s.level]}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
