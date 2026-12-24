import { about } from '../data/content.js'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="about-grid">
        <div className="about-aside">
          <p className="eyebrow" data-reveal>
            <span className="dot" />
            {about.label}
          </p>
          <h2 className="about-title serif" data-reveal style={{ '--i': 1 }}>
            {about.title}
          </h2>
        </div>

        <div className="about-main">
          <p className="about-lede" data-reveal>
            {about.lede}
          </p>
          {about.paragraphs.map((text, index) => (
            <p className="about-text" key={text.slice(0, 24)} data-reveal style={{ '--i': index + 1 }}>
              {text}
            </p>
          ))}

          <dl className="about-facts" data-reveal style={{ '--i': 2 }}>
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <ul className="principles">
        {about.principles.map((item, index) => (
          <li key={item.title} data-reveal style={{ '--i': index }}>
            <span className="principle-index">0{index + 1}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
