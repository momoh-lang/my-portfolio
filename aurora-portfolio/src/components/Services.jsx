import React from 'react'
import { useLang } from '../i18n.jsx'

export default function Services() {
  const { t } = useLang()

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <section className="services section" id="services">
        <div className="section-head">
          <div className="section-label">
            <span className="rule" />
            <span className="mono">{t.services.label}</span>
          </div>
          <h2>{t.services.title}</h2>
          <p className="section-sub">{t.services.sub}</p>
        </div>

        <div className="services-grid">
          {t.services.items.map((s, i) => (
            <article className="service" key={s.title}>
              <span className="service-index mono">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul className="service-points">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="inline-cta">
          <p>{t.contact.sub}</p>
          <button className="btn btn-solid" onClick={() => scrollTo('contact')}>
            <span className="label">{t.services.cta}</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="btn-icon">
              <path d="M5 12h14m0 0l-6-6m6 6l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </section>

      <section className="process section" id="process">
        <div className="section-head">
          <div className="section-label">
            <span className="rule" />
            <span className="mono">{t.process.label}</span>
          </div>
          <h2>{t.process.title}</h2>
          <p className="section-sub">{t.process.sub}</p>
        </div>

        <ol className="process-list">
          {t.process.steps.map((step, i) => (
            <li className="process-step" key={step.title}>
              <span className="process-num mono">{String(i + 1).padStart(2, '0')}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
