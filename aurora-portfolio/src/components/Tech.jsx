import { useMemo, useState } from 'react'
import { tech } from '../data/content.js'

export default function Tech() {
  const items = useMemo(
    () => tech.groups.flatMap((group) => group.items.map((item) => ({ ...item, group: group.name }))),
    []
  )
  const [active, setActive] = useState(items[0].name)
  const current = items.find((item) => item.name === active) ?? items[0]

  return (
    <section id="tech" className="section tech">
      <header className="section-head section-head-split">
        <div>
          <p className="eyebrow" data-reveal>
            <span className="dot" />
            {tech.label}
          </p>
          <h2 className="section-title" data-reveal style={{ '--i': 1 }}>
            {tech.title}
          </h2>
        </div>
        <p className="section-lede" data-reveal style={{ '--i': 2 }}>
          {tech.intro}
        </p>
      </header>

      <div className="orbit-wrap" data-reveal>
        <div className="orbit" role="group" aria-label="Technologies">
          <span className="orbit-ring ring-a" aria-hidden="true" />
          <span className="orbit-ring ring-b" aria-hidden="true" />
          <span className="orbit-core" aria-hidden="true" />

          <div className="orbit-center">
            <p className="orbit-group">{current.group}</p>
            <p className="orbit-name">{current.name}</p>
            <p className="orbit-note">{current.note}</p>
            <span className={`orbit-level level-${current.level}`}>
              {tech.levels[current.level]}
            </span>
          </div>

          <ul className="orbit-items">
            {items.map((item, index) => {
              const ring = index < 8 ? 'a' : 'b'
              const count = ring === 'a' ? 8 : items.length - 8
              const offset = ring === 'a' ? 0 : 4
              const angle = ((index - offset) / count) * 360 - 90
              return (
                <li
                  key={item.name}
                  style={{ '--angle': `${angle}deg`, '--radius': ring === 'a' ? '31%' : '47%' }}
                >
                  <button
                    type="button"
                    className={`orbit-chip ${active === item.name ? 'is-on' : ''}`}
                    onMouseEnter={() => setActive(item.name)}
                    onFocus={() => setActive(item.name)}
                    onClick={() => setActive(item.name)}
                    aria-pressed={active === item.name}
                  >
                    {item.name}
                    <i className={`level-dot level-${item.level}`} aria-hidden="true" />
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        <ul className="tech-legend">
          <li><i className="level-dot level-working" /> {tech.levels.working}</li>
          <li><i className="level-dot level-learning" /> {tech.levels.learning}</li>
        </ul>
      </div>
    </section>
  )
}
