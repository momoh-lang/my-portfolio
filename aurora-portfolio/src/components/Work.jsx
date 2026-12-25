import { work, projects } from '../data/content.js'

const base = import.meta.env.BASE_URL

function openLabel(project) {
  return project.kind === 'devmaster' ? null : project.liveLabel
}

export default function Work() {
  return (
    <section id="work" className="section work work-gallery">
      <span className="work-ghost" aria-hidden="true">WORK</span>

      <header className="work-head">
        <p className="label" data-reveal>{work.label}</p>
        <h2 className="giant" data-reveal style={{ '--i': 1 }}>
          <span>{work.titleTop}</span>
          <span className="violet">{work.titleBottom}</span>
          <i aria-hidden="true">/</i>
        </h2>
        <p className="lede" data-reveal style={{ '--i': 2 }}>{work.intro}</p>
      </header>

      <div className="pgallery">
        {projects.map((project, index) => (
          <article
            className={`pcard pcard--${project.kind}`}
            key={project.id}
            style={{
              '--accent': project.accent,
              '--accent-ink': project.accentInk,
              '--z': index + 1
            }}
          >
            <div className="pcard-head">
              <span className="pcard-num">( {project.number} )</span>
              <h3 className="pcard-name">{project.title}</h3>
              <p className="pcard-cat">
                {project.category}
                <span> / {project.year}</span>
              </p>
              <span className="pcard-status">
                <i aria-hidden="true" />
                {project.status}
              </span>
            </div>

            <div className="pcard-body">
              <div className="pcard-media">
                {project.tall ? (
                  <a
                    className="pshot"
                    href={project.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={openLabel(project)}
                  >
                    <img
                      className="pshot-desktop"
                      src={base + project.tall}
                      alt={project.alt}
                      width="1440"
                      height="2000"
                      loading="lazy"
                      decoding="async"
                      onLoad={(event) => event.currentTarget.classList.add('is-loaded')}
                    />
                    {project.mobile && (
                      <img
                        className="pshot-mobile"
                        src={base + project.mobile}
                        alt=""
                        width="780"
                        height="1688"
                        loading="lazy"
                        decoding="async"
                        onLoad={(event) => event.currentTarget.classList.add('is-loaded')}
                      />
                    )}
                    <span className="pshot-sheen" aria-hidden="true" />
                    <span className="pshot-open">
                      {project.liveLabel}
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 13 13 3M6 3h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </span>
                  </a>
                ) : (
                  <div
                    className="pcard-cover"
                    role="img"
                    aria-label="DEV MASTER: a programming education platform in development, with no public build yet"
                  >
                    <span className="pcard-cover-word">DEV</span>
                    <span className="pcard-cover-word is-outline">MASTER</span>
                    <span className="pcard-cover-rule" aria-hidden="true" />
                    <span className="pcard-cover-note">In development — no public build</span>
                  </div>
                )}
              </div>

              <div className="pcard-info">
                <p className="pcard-summary">{project.summary}</p>

                <ul className="chips">
                  {project.tech.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="pcard-links">
                  {project.live && (
                    <a className="pcard-link" href={project.live} target="_blank" rel="noreferrer noopener">
                      Visit the site
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 13 13 3M6 3h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </a>
                  )}
                  {project.repo && (
                    <a className="pcard-link is-ghost" href={project.repo} target="_blank" rel="noreferrer noopener">
                      Source code
                      <svg viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M3 13 13 3M6 3h7v7" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </a>
                  )}
                  {!project.live && !project.repo && (
                    <span className="pcard-link is-off">No public link yet</span>
                  )}
                </div>

                <p className="pcard-foot">
                  <span>{project.year}</span>
                  <span>Real build · real screenshots</span>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <p className="work-note" data-reveal>{work.note}</p>
    </section>
  )
}
