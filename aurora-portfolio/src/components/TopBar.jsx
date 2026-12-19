import React, { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n.jsx'
import { profile } from '../data/site.js'

export function BrandMark({ compact }) {
  const { t } = useLang()
  return (
    <span className="brandmark">
      <svg width="30" height="30" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="dropMark" x1="32" y1="6" x2="32" y2="58">
            <stop offset="0" stopColor="#b7fff4" />
            <stop offset="0.55" stopColor="#79e6da" />
            <stop offset="1" stopColor="#5f8fe0" />
          </linearGradient>
        </defs>
        <path
          d="M32 5C32 5 47 24.5 47 37.5A15 15 0 0 1 17 37.5C17 24.5 32 5 32 5Z"
          fill="url(#dropMark)"
          fillOpacity="0.9"
        />
        <ellipse cx="26" cy="32" rx="3.4" ry="5" fill="#05070a" fillOpacity="0.35" transform="rotate(-18 26 32)" />
      </svg>
      <span>
        <span className="brandmark-text">{t.hero.name}</span>
        {!compact && <span className="brandmark-sub">{t.hero.role}</span>}
      </span>
    </span>
  )
}

/* Fixed topbar: brand, scrollspy nav, language toggle, mobile menu */
export default function TopBar({ sections }) {
  const { t, toggle, isRTL } = useLang()
  const [active, setActive] = useState('home')
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const lastY = useRef(0)
  const menuRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > 160 && y > lastY.current && !open)
      lastY.current = y
      let current = 'home'
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = s.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [sections, open])

  /* Escape closes the mobile menu and returns focus to the trigger */
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        document.getElementById('menu-trigger')?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    const el = document.getElementById(id)
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    }
    setHidden(false)
  }

  return (
    <header className={hidden ? 'topbar is-hidden' : 'topbar'}>
      <a href="#home" onClick={go('home')} aria-label={`${t.hero.name} — ${t.nav.home}`}>
        <BrandMark compact={isRTL} />
      </a>

      <nav className="nav-links" aria-label="Primary">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="nav-link"
            data-active={active === s.id}
            aria-current={active === s.id ? 'true' : undefined}
            onClick={go(s.id)}
          >
            {t.nav[s.id]}
          </a>
        ))}
      </nav>

      <div className="topbar-actions">
        <button className="lang-switch" onClick={toggle} aria-label={t.misc.langSwitchLabel} lang={isRTL ? 'en' : 'ar'}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
            <path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <span>{t.misc.langLabel}</span>
        </button>

        <button
          id="menu-trigger"
          className="menu-btn"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? t.misc.close : t.misc.menu}
        >
          <span className={open ? 'bar bar-a open' : 'bar bar-a'} />
          <span className={open ? 'bar bar-b open' : 'bar bar-b'} />
        </button>
      </div>

      <div id="mobile-menu" className={open ? 'menu-panel open' : 'menu-panel'} ref={menuRef} hidden={!open}>
        <nav aria-label="Mobile">
          {sections.map((s, i) => (
            <a key={s.id} href={`#${s.id}`} onClick={go(s.id)} className="menu-link" data-active={active === s.id}>
              <span className="menu-index">{String(i + 1).padStart(2, '0')}</span>
              {t.nav[s.id]}
            </a>
          ))}
        </nav>
        <div className="menu-foot">
          <a href={profile.links.email} className="menu-contact">{profile.email}</a>
          <a href={profile.links.whatsapp} target="_blank" rel="noopener noreferrer" className="menu-contact">
            {profile.whatsappNumber}
          </a>
        </div>
      </div>
    </header>
  )
}

/* Scroll progress line at the very top */
export function ScrollProgress({ progressRef }) {
  return <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
}
