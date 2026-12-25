import { useState } from 'react'
import { contact, profile } from '../data/content.js'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard unavailable; fall back to mailto.
      window.location.href = profile.links.email
    }
  }

  return (
    <section id="contact" className="section contact">
      <p className="label" data-reveal>{contact.label}</p>

      <h2 className="giant contact-giant" data-reveal style={{ '--i': 1 }}>
        <span>{contact.titleTop}</span>
        <span className="violet">{contact.titleBottom}</span>
        <i aria-hidden="true">/</i>
      </h2>

      <div className="contact-grid">
        <p className="lede" data-reveal style={{ '--i': 2 }}>{contact.text}</p>

        <div className="contact-primary" data-reveal style={{ '--i': 3 }}>
          <span className="contact-primary-label">Email me directly</span>
          <a className="contact-primary-email" href={profile.links.email}>
            {profile.email}
          </a>
          <button
            type="button"
            className="contact-copy"
            onClick={copyEmail}
            aria-live="polite"
          >
            {copied ? 'Copied' : 'Copy email'}
          </button>
        </div>

        <ul className="channels" data-reveal style={{ '--i': 4 }}>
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

      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Designed and built by {profile.name}</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </section>
  )
}