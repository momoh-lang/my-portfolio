import { work, projects } from '../data/content.js'
import ConceptFrame from './ConceptFrame.jsx'

export default function Work() {
  return (
    <section id="work" className="section work">
      <header className="section-head">
        <p className="eyebrow" data-reveal>
          <span className="dot" />
          {work.label}
        </p>
        <h2 className="section-title" data-reveal style={{ '--i': 1 }}>
          {work.title}
        </h2>
        <p className="section-lede" data-reveal style={{ '--i': 2 }}>
          {work.intro}
        </p>
      </header>

      <div className="work-list">
        {projects.map((project, index) => (
          <article
            className="work-item"
            key={project.id}
            data-reveal
            style={{ '--i': index % 2 }}
          >
            <div className="work-top">
              <span className="work-number">{project.number}</span>
              <div className="work-heading">
                <h3>{project.title}</h3>
                <p>
                  {project.category} <span aria-hidden="true">/</span> {project.year}
                </p>
              </div>
              <span className="badge">{project.status}</span>
            </div>

            <div className="work-grid">
              <div className="work-frame">
                <ConceptFrame kind={project.kind} title={project.title} />
              </div>

              <div className="work-info">
                <p className="work-summary">{project.summary}</p>
                <div className="work-block">
                  <h4>Objective</h4>
                  <p>{project.objective}</p>
                </div>
                <div className="work-block">
                  <h4>Built with</h4>
                  <ul className="chips">
                    {project.tech.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <p className="work-note">{work.note}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
