import { contact, profile } from '../data/content.js'

export default function Contact() {
  return (
    <section id="contact" className="contact-close">
      <div className="section contact">
        <p className="label" data-reveal>{contact.label}</p>

        <h2 className="giant contact-giant" data-reveal style={{ '--i': 1 }}>
          <span>{contact.titleTop}</span>
          <span className="violet">{contact.titleBottom}</span>
          <i aria-hidden="true">/</i>
        </h2>

        <div className="contact-grid">
          <p className="lede" data-reveal style={{ '--i': 2 }}>{contact.text}</p>

          <ul className="channels" data-reveal style={{ '--i': 3 }}>
            {contact.channels.map((channel) => (
              <li key={channel.key}>
                <a
                  href={channel.href}
                  {...(channel.key === 'github' ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
                >
                  <span className="ch-label">{channel.label}</span>
                  <span className="ch-value">{channel.value}</span>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="contact-sign" aria-hidden="true">MOHAMED HAFEZ</p>

        <footer className="footer">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>Designed and built by {profile.name}</span>
          <a href="#home">Back to top ↑</a>
        </footer>
      </div>
    </section>
  )
}
