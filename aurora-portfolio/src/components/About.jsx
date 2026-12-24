import { about } from '../data/content.js'

export default function About() {
  return (
    <section id="about" className="section about">
      <p className="label" data-reveal>{about.label}</p>

      <div className="about-grid">
        <div className="about-copy">
          <h2 className="about-title" data-reveal style={{ '--i': 1 }}>
            <span>{about.titleTop}</span>
            <span className="serif">{about.titleBottom}</span>
          </h2>

          <p className="lede" data-reveal style={{ '--i': 2 }}>{about.lede}</p>
          {about.paragraphs.map((text, index) => (
            <p className="about-text" key={text.slice(0, 20)} data-reveal style={{ '--i': index + 2 }}>
              {text}
            </p>
          ))}

          <dl className="about-facts" data-reveal style={{ '--i': 3 }}>
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="principles" data-reveal style={{ '--i': 4 }}>
            {about.principles.map((item, index) => (
              <li key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>

        <figure className="about-visual" data-reveal style={{ '--i': 2 }}>
          <img
            src={`${import.meta.env.BASE_URL}hero-room.jpg`}
            alt="The workspace: a dark desk with two monitors and violet light"
            width="1600"
            height="864"
            loading="lazy"
          />
          <figcaption>Night shift — Cairo, remotely.</figcaption>
        </figure>
      </div>
    </section>
  )
}
