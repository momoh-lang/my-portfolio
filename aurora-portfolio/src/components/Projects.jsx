import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLang } from '../i18n.jsx'
import { projects } from '../data/projects.js'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'
import ProjectPreview from './ProjectPreview.jsx'

export default function Projects() {
  const { t, lang } = useLang()
  const reduced = usePrefersReducedMotion()
  const root = useRef()
  const [openId, setOpenId] = useState(null)

  useEffect(() => {
    if (!root.current || reduced) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      root.current.querySelectorAll('.showcase').forEach((el) => {
        const trigger = { trigger: el, start: 'top 82%', once: true }
        const head = el.querySelector('.showcase-head')
        const visual = el.querySelector('.showcase-visual')
        const meta = el.querySelectorAll('.showcase-meta > *')
        if (head) {
          gsap.fromTo(head, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: trigger })
        }
        if (visual) {
          gsap.fromTo(
            visual,
            { clipPath: 'inset(12% 6% 12% 6% round 26px)', opacity: 0.35 },
            {
              clipPath: 'inset(0% 0% 0% 0% round 26px)',
              opacity: 1,
              duration: 1.25,
              ease: 'power3.out',
              scrollTrigger: trigger
            }
          )
          const inner = visual.querySelector('.showcase-parallax')
          if (inner) {
            gsap.fromTo(
              inner,
              { yPercent: -5 },
              {
                yPercent: 5,
                ease: 'none',
                scrollTrigger: { trigger: visual, start: 'top bottom', end: 'bottom top', scrub: true }
              }
            )
          }
        }
        gsap.fromTo(
          meta,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: 'power3.out', scrollTrigger: { trigger: el.querySelector('.showcase-meta') || el, start: 'top 90%', once: true } }
        )
      })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="projects section" id="work" ref={root}>
      <header className="work-head">
        <div className="section-label">
          <span className="rule" />
          <span className="mono">{t.work.label}</span>
        </div>
        <h2 className="work-title">{t.work.title}</h2>
        <div className="work-intro">
          <p className="section-sub">{t.work.sub}</p>
          <span className="work-count mono" aria-hidden="true">
            {String(projects.length).padStart(2, '0')} / {t.work.label}
          </span>
        </div>
      </header>

      <div className="work-list">
        {projects.map((p) => {
          const copy = p[lang] || p.en
          const open = openId === p.id
          return (
            <article className="showcase" key={p.id} style={{ '--accent': p.accent }}>
              <div className="showcase-head">
                <span className="showcase-index" aria-hidden="true">{p.number}</span>
                <div className="showcase-heading">
                  <div className="showcase-overline mono">
                    <span>{copy.category}</span>
                    <span className="showcase-dot" aria-hidden="true" />
                    <span>{p.year}</span>
                  </div>
                  <h3>{copy.title}</h3>
                </div>
                <span className="showcase-status mono">
                  <i aria-hidden="true" />
                  {t.work.statusConcept}
                </span>
              </div>

              <div className="showcase-visual">
                <span className="showcase-glow" aria-hidden="true" />
                <div className="showcase-parallax">
                  {p.preview ? (
                    <img src={p.preview} alt={`${copy.title} — ${t.work.label}`} loading="lazy" className="showcase-shot" />
                  ) : (
                    <ProjectPreview kind={p.kind} accent={p.accent} label={`${p.id.replace(/-/g, '')}.concept`} />
                  )}
                </div>
                <span className="showcase-accent" aria-hidden="true" />
              </div>

              <p className="showcase-summary">{copy.summary}</p>

              <div className="showcase-meta">
                <div className="meta-col">
                  <span className="meta-label mono">{t.work.role}</span>
                  <p>{copy.role}</p>
                </div>
                <div className="meta-col">
                  <span className="meta-label mono">{t.work.purpose}</span>
                  <p>{copy.purpose}</p>
                </div>
                <div className="meta-col">
                  <span className="meta-label mono">{t.work.tech}</span>
                  <ul className="tech-inline" aria-label={t.work.tech}>
                    {p.tech.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
                <div className="meta-actions">
                  {p.demoUrl && (
                    <a className="btn btn-solid btn-sm" href={p.demoUrl} target="_blank" rel="noopener noreferrer">
                      <span className="label">{t.work.demo}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {p.repoUrl && (
                    <a className="btn btn-line btn-sm" href={p.repoUrl} target="_blank" rel="noopener noreferrer">
                      <span className="label">{t.work.repo}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  <button
                    className={open ? 'btn-ghost is-open' : 'btn-ghost'}
                    onClick={() => setOpenId(open ? null : p.id)}
                    aria-expanded={open}
                    aria-controls={`case-${p.id}`}
                  >
                    {open ? t.work.close : t.work.caseStudy}
                    <span className="ghost-mark" aria-hidden="true">{open ? '−' : '+'}</span>
                  </button>
                </div>
              </div>

              {open && (
                <div className="case-study" id={`case-${p.id}`}>
                  <div className="case-block">
                    <span className="case-label mono">{t.work.problem}</span>
                    <p>{copy.problem}</p>
                  </div>
                  <div className="case-block">
                    <span className="case-label mono">{t.work.solution}</span>
                    <p>{copy.solution}</p>
                  </div>
                  <div className="case-block">
                    <span className="case-label mono">{t.work.features}</span>
                    <ul className="case-features">
                      {copy.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="case-block case-meta">
                    <span className="case-label mono">{t.work.tech}</span>
                    <p className="case-tech">{p.tech.join(' · ')}</p>
                    <span className="case-label mono">{t.work.status}</span>
                    <p className="case-status">{t.work.statusConcept}</p>
                    {p.repoUrl && (
                      <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                        {t.work.repo}
                      </a>
                    )}
                  </div>
                </div>
              )}
            </article>
          )
        })}
      </div>

      <p className="concepts-note">{t.work.conceptsNote}</p>
    </section>
  )
}
