import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLang } from '../i18n.jsx'
import { profile } from '../data/site.js'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'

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
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '[data-channels]', start: 'top 88%', once: true } }
      )
      gsap.fromTo(
        '[data-contact-head]',
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.06, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 80%', once: true } }
      )
    }, root)
    return () => ctx.revert()
  }, [reduced, t])

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <section className="contact section" id="contact" ref={root}>
      <div className="contact-inner">
        <div className="section-label" data-contact-head>
          <span className="rule" />
          <span className="mono">{t.contact.label}</span>
        </div>
        <h2 data-contact-head>{t.contact.title}</h2>
        <p className="contact-sub" data-contact-head>{t.contact.sub}</p>

        <div className="contact-primary" data-contact-head>
          <a className="btn btn-solid" href={`${profile.links.email}?subject=Project%20inquiry%20%E2%80%94%20website`}>
            <span className="label">{t.contact.emailCta}</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="btn-icon">
              <path d="M5 12h14m0 0l-6-6m6 6l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a className="btn btn-line" href={profile.links.whatsapp} target="_blank" rel="noopener noreferrer">
            <span className="label">{t.contact.whatsappCta}</span>
            <span aria-hidden="true">↗</span>
          </a>
          <span className="reply-note">{t.contact.replyNote}</span>
        </div>

        <div className="channels" data-channels>
          {t.contact.channels.map((c) => (
            <a
              key={c.key}
              className="channel"
              href={profile.links[c.key]}
              target={c.key === 'email' ? undefined : '_blank'}
              rel={c.key === 'email' ? undefined : 'noopener noreferrer'}
              data-channel
            >
              <div className="channel-top">
                <span className="channel-icon">{ICONS[c.key]}</span>
                <span className="channel-arrow" aria-hidden="true">↗</span>
              </div>
              <span>
                <span className="channel-name">{c.name}</span>
                <span className="channel-desc">{c.desc}</span>
                <span className="channel-handle" dir="ltr">{c.handle}</span>
              </span>
            </a>
          ))}
        </div>
      </div>

      <footer>
        <div className="footer-inner">
          <span className="footer-note">{t.contact.footerNote}</span>
          <div className="footer-links">
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profile.links.email}>Email</a>
            <a href={profile.links.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
          <span className="footer-note">{t.contact.rights}</span>
          <button className="to-top" onClick={backToTop}>
            {t.misc.backToTop}
            <span aria-hidden="true">↑</span>
          </button>
        </div>
      </footer>
    </section>
  )
}
