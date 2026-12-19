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
      root.current.querySelectorAll('.project').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 48 },
          {
            opacity: 1, y: 0, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 88%', once: true }
          }
        )
      })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="projects section" id="work" ref={root}>
      <div className="section-head">
        <div className="section-label">
          <span className="rule" />
          <span className="mono">{t.work.label}</span>
        </div>
        <h2>{t.work.title}</h2>
        <p className="section-sub">{t.work.sub}</p>
      </div>

      <div className="projects-list">
        {projects.map((p, i) => {
          const copy = p[lang] || p.en
          const open = openId === p.id
          return (
            <article className="project" key={p.id} data-flip={i % 2 === 1}>
              <div className="project-visual">
                {p.preview ? (
                  <img src={p.preview} alt={`${copy.title} — preview`} loading="lazy" className="project-shot" />
                ) : (
                  <button
                    type="button"
                    className="preview-button"
                    onClick={() => setOpenId(open ? null : p.id)}
                    aria-expanded={open}
                    aria-controls={`case-${p.id}`}
                    aria-label={`${copy.title} — ${t.work.caseStudy}`}
                  >
                    <ProjectPreview kind={p.kind} accent={p.accent} label={`${p.id.replace(/-/g, '')}.concept`} />
                  </button>
                )}
                <span className="concept-badge">
                  <span className="concept-dot" />
                  {t.work.statusConcept}
                </span>
              </div>

              <div className="project-body">
                <div className="project-overline">
                  <span className="project-index">{p.number}</span>
                  <span className="mono">{copy.category}</span>
                  <span className="project-year mono">{p.year}</span>
                </div>
                <h3>{copy.title}</h3>
                <p className="project-summary">{copy.summary}</p>

                <ul className="tech-inline" aria-label={t.work.tech}>
                  {p.tech.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div className="project-actions">
                  {p.demoUrl ? (
                    <a className="btn btn-solid btn-sm" href={p.demoUrl} target="_blank" rel="noopener noreferrer">
                      <span className="label">{t.work.demo}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span className="project-status">
                      <i aria-hidden="true" />
                      {t.work.status}: {t.work.statusConcept}
                    </span>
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
