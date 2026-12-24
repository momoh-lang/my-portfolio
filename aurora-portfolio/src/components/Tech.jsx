import { tech } from '../data/content.js'

export default function Tech() {
  return (
    <section id="tech" className="section tech">
      <header className="tech-head">
        <p className="label" data-reveal>{tech.label}</p>
        <h2 className="tech-title" data-reveal style={{ '--i': 1 }}>{tech.title}</h2>
        <p className="lede" data-reveal style={{ '--i': 2 }}>{tech.intro}</p>
      </header>

      <div className="tech-grid">
        {tech.groups.map((group, gIndex) => (
          <div className="tech-group" key={group.name} data-reveal style={{ '--i': gIndex }}>
            <h3>{group.name}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item.name}>
                  <span className="tech-name">{item.name}</span>
                  <span className={`tech-level level-${item.level}`}>
                    <i className="level-dot" />
                    {tech.levels[item.level]}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
