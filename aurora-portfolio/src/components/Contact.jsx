import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLang } from '../i18n.jsx'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

/* Editable placeholders — swap these values when real details arrive */
const LINKS = {
  email: 'mailto:hello@noorrahman.dev',
  whatsapp: 'https://wa.me/000000000000',
  linkedin: 'https://www.linkedin.com/in/noor-rahman',
  github: 'https://github.com/noorrahman-dev'
}

const ICONS = {
  email: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  whatsapp: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.1A9 9 0 1 0 12 3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5.6 0 1-.5 1-1l-1.5-1-1 .8c-1-.5-1.8-1.3-2.3-2.3l.8-1-1-1.5c-.5 0-1 .4-1 1z" fill="currentColor" />
    </svg>
  ),
  linkedin: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 10.5V17M8 7.6v.1M12 17v-3.6c0-1.2.8-2 1.9-2s1.9.8 1.9 2V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  github: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9.5 19.5c-4 1-4-2.5-6-3m12 5v-3.9c0-1 .1-1.4-.5-2 2.3-.5 4-1.8 4-5a4 4 0 0 0-1-2.7 3.7 3.7 0 0 0-.1-2.8s-1-.3-3.4 1.3a9 9 0 0 0-5 0C7.1 1 6.1 1.3 6.1 1.3a3.7 3.7 0 0 0-.1 2.8 4 4 0 0 0-1 2.8c0 3.1 1.7 4.4 4 4.9-.6.6-.6 1.2-.5 2V21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Contact() {
  const { t } = useLang()
  const reduced = usePrefersReducedMotion()
  const root = useRef()

  useEffect(() => {
    if (!root.current || reduced) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-channel]',
        { opacity: 0, y: 34 },
        {
          opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out',
          scrollTrigger: { trigger: '[data-channels]', start: 'top 82%', once: true }
        }
      )
      gsap.fromTo(
        '[data-contact-head]',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 78%', once: true } }
      )
    }, root)
    return () => ctx.revert()
  }, [reduced, t])

  return (
    <section className="contact section" id="contact" ref={root}>
      <div className="contact-inner">
        <div className="section-label" data-contact-head>
          <span className="rule" />
          <span className="mono">{t.contact.label}</span>
        </div>
        <h2 data-contact-head>{t.contact.title}</h2>
        <p className="contact-sub" data-contact-head>{t.contact.sub}</p>
        <div className="channels" data-channels>
          {t.contact.channels.map((c) => (
            <a
              key={c.key}
              className="channel"
              href={LINKS[c.key]}
              target={c.key === 'email' ? undefined : '_blank'}
              rel="noopener noreferrer"
              data-channel
            >
              <div className="channel-top">
                <span className="channel-icon">{ICONS[c.key]}</span>
                <span className="channel-arrow" aria-hidden="true">↗</span>
              </div>
              <span>
                <span className="channel-name">{c.name}</span>
                <span style={{ display: 'block' }} className="channel-desc">{c.desc}</span>
                <span style={{ display: 'block' }} className="channel-handle" dir="ltr">{c.handle}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
      <footer>
        <div className="footer-inner">
          <span className="footer-note">{t.contact.footer}</span>
          <span className="footer-note">{t.contact.note}</span>
          <span className="footer-note">{t.contact.rights}</span>
        </div>
      </footer>
    </section>
  )
}
