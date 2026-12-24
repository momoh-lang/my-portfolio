import { services } from '../data/content.js'

export default function Services() {
  return (
    <section id="services" className="section services">
      <header className="services-head">
        <p className="label" data-reveal>{services.label}</p>
        <h2 className="giant" data-reveal style={{ '--i': 1 }}>
          <span>{services.titleTop}</span>
          <span className="violet">{services.titleBottom}</span>
          <i aria-hidden="true">/</i>
        </h2>
        <p className="lede" data-reveal style={{ '--i': 2 }}>{services.intro}</p>
      </header>

      <ul className="svc-list">
        {services.items.map((item, index) => (
          <li key={item.number} data-reveal style={{ '--i': index % 3 }}>
            <span className="svc-num">( {item.number} )</span>
            <div className="svc-main">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <ul className="svc-sub">
                {item.sub.map((line, i) => (
                  <li key={line}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>

      <a className="svc-cta" href="#contact" data-reveal>
        Start a project
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </a>
    </section>
  )
}
