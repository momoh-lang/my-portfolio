import { work, projects } from '../data/content.js'
import ConceptFrame from './ConceptFrame.jsx'

export default function Work() {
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

      <div className="cases">
        {projects.map((project, index) => (
          <article className="case" key={project.id} data-reveal>
            <div className="case-media">
              <ConceptFrame kind={project.kind} title={project.title} />
              <span className="case-status">{project.status}</span>
            </div>

            <div className="case-body">
              <span className="case-num">( {project.number} )</span>
              <h3>{project.title}</h3>
              <p className="case-cat">
                {project.category} <span aria-hidden="true">/</span> {project.year}
              </p>
              <p className="case-summary">{project.summary}</p>

              <div className="case-block">
                <h4>Objective</h4>
                <p>{project.objective}</p>
              </div>

              <ul className="chips">
                {project.tech.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {index === 0 && <p className="case-note">{work.note}</p>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
