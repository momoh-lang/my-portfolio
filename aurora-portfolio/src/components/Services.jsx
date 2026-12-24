import { services } from '../data/content.js'

export default function Services() {
  return (
    <section id="services" className="section services">
      <header className="section-head section-head-split">
        <div>
          <p className="eyebrow" data-reveal>
            <span className="dot" />
            {services.label}
          </p>
          <h2 className="section-title" data-reveal style={{ '--i': 1 }}>
            {services.title}
          </h2>
        </div>
        <p className="section-lede" data-reveal style={{ '--i': 2 }}>
          {services.intro}
        </p>
      </header>

      <ul className="service-list">
        {services.items.map((item, index) => (
          <li key={item.number} data-reveal style={{ '--i': index % 3 }}>
            <span className="service-number">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <a href="#contact" className="service-link" aria-label={`Ask about ${item.title}`}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
