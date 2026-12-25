import { useEffect } from 'react'
import { work, projects } from '../data/content.js'

const base = import.meta.env.BASE_URL

/** Slow vertical drift on each screenshot while its row crosses the screen. */
function useShotDrift() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const shots = Array.from(document.querySelectorAll('[data-drift]'))
    if (!shots.length) return undefined

    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      shots.forEach((shot) => {
        const rect = shot.getBoundingClientRect()
        if (rect.bottom < -200 || rect.top > vh + 200) return
        const progress = (rect.top + rect.height / 2 - vh / 2) / vh
        const shift = Math.max(-26, Math.min(26, progress * -34))
        shot.style.setProperty('--drift', shift.toFixed(2) + 'px')
      })
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
}

export default function Work() {
  useShotDrift()

  return (
    <section id="work" className="section work">
      <header className="work-head">
        <p className="label" data-reveal>{work.label}</p>
        <h2 className="giant" data-reveal style={{ '--i': 1 }}>
          <span>{work.titleTop}</span>
          <span className="violet">{work.titleBottom}</span>
          <i aria-hidden="true">/</i>
        </h2>
        <p className="lede" data-reveal style={{ '--i': 2 }}>{work.intro}</p>
      </header>

      <div className="showcase">
        {projects.map((project) => (
          <article
            className={`case case--${project.kind}`}
            key={project.id}
            style={{ '--accent': project.accent, '--accent-ink': project.accentInk }}
          >
            <div className="case-media" data-reveal>
              <span className="case-ghost" aria-hidden="true">{project.number}</span>

              {project.tall ? (
                <a
                  className="shot"
                  href={project.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`${project.liveLabel}: ${project.title}`}
                >
                  <span className="shot-window" data-drift>
                    <img
                      className="shot-img"
                      src={base + project.tall}
                      alt={project.alt}
                      width="1440"
                      height="2000"
                      loading="lazy"
                      decoding="async"
                      ref={(node) => { if (node?.complete) node.classList.add('is-loaded') }}
                      onLoad={(event) => event.currentTarget.classList.add('is-loaded')}
                    />
                    {project.mobile && (
                      <img
                        className="shot-img shot-img--mobile is-loaded"
                        src={base + project.mobile}
                        alt=""
                        width="780"
                        height="1688"
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                    <span className="shot-sheen" aria-hidden="true" />
                    <span className="shot-vignette" aria-hidden="true" />
                    <span className="shot-open">
                      {project.liveLabel}
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 13 13 3M6 3h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </span>
                  </span>

                  {project.mobile && (
                    <span className="shot-phone" aria-hidden="true">
                      <img
                        src={base + project.mobile}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        ref={(node) => { if (node?.complete) node.classList.add('is-loaded') }}
                        onLoad={(event) => event.currentTarget.classList.add('is-loaded')}
                      />
                    </span>
                  )}
                </a>
              ) : (
                <div className="cover-type" role="img" aria-label="DEV MASTER: a programming education platform in development, with no public build yet">
                  <span className="cover-word">DEV</span>
                  <span className="cover-word outline">MASTER</span>
                  <span className="cover-rule" aria-hidden="true" />
                  <span className="cover-note">In development — no public build</span>
                </div>
              )}

              <span className="case-status">
                <i aria-hidden="true" />
                {project.status}
              </span>
            </div>

            <div className="case-copy">
              <span className="case-num" data-reveal>( {project.number} )</span>
              <h3 className="case-title" data-reveal style={{ '--i': 1 }}>
                {project.titleLines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h3>
              <p className="case-cat" data-reveal style={{ '--i': 2 }}>
                {project.category} <span aria-hidden="true">/</span> {project.year}
              </p>
              <p className="case-summary" data-reveal style={{ '--i': 3 }}>{project.summary}</p>

              <ul className="chips" data-reveal style={{ '--i': 4 }}>
                {project.tech.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="case-links" data-reveal style={{ '--i': 5 }}>
                {project.live && (
                  <a
                    className="case-link"
                    href={project.live}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Live site
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 13 13 3M6 3h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </a>
                )}
                {project.repo && (
                  <a
                    className="case-link ghost"
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Repository
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 13 13 3M6 3h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  </a>
                )}
                {!project.live && !project.repo && (
                  <span className="case-link is-off">No public link yet</span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="work-note" data-reveal>{work.note}</p>
    </section>
  )
}
