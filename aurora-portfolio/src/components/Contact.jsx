import { contact, profile } from '../data/content.js'

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="contact-head">
        <p className="eyebrow" data-reveal>
          <span className="dot" />
          {contact.label}
        </p>
        <h2 className="contact-title" data-reveal style={{ '--i': 1 }}>
          {contact.title}
        </h2>
      </div>

      <div className="contact-grid">
        <p className="contact-text" data-reveal style={{ '--i': 1 }}>
          {contact.text}
        </p>

        <ul className="contact-links" data-reveal style={{ '--i': 2 }}>
          {contact.channels.map((channel) => (
            <li key={channel.key}>
              <a
                href={channel.href}
                {...(channel.key === 'github'
                  ? { target: '_blank', rel: 'noreferrer noopener' }
                  : {})}
              >
                <span className="contact-label">{channel.label}</span>
                <span className="contact-value">{channel.value}</span>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Designed and built by {profile.name}</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </section>
  )
}
