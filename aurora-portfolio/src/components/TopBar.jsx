import React, { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n.jsx'

export function BrandMark({ compact }) {
  return (
    <span className="brandmark" aria-label="Noor Rahman — Aurora Labs">
      <svg width="30" height="30" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="bg1" x1="0" y1="0" x2="64" y2="64">
            <stop offset="0" stopColor="#7ce7ff" />
            <stop offset="1" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <path d="M32 10 L52 54 L32 44 L12 54 Z" fill="url(#bg1)" />
      </svg>
      <span>
        <span className="brandmark-text">Noor Rahman</span>
        {!compact && <span className="brandmark-sub">WEB DEVELOPER</span>}
      </span>
    </span>
  )
}

/* Fixed topbar: brand, nav (scrollspy active state), language toggle */
export default function TopBar({ sections }) {
  const { t, toggle, isRTL } = useLang()
  const [active, setActive] = useState('home')
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > 140 && y > lastY.current && y > 300)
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
  }, [sections])

  const go = (id) => (e) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setHidden(false)
  }

  return (
    <header
      className="topbar"
      style={{ transform: hidden ? 'translateY(-100%)' : 'translateY(0)', transition: 'transform 0.5s cubic-bezier(0.16,1,0.3,1)' }}
    >
      <a href="#home" onClick={go('home')} aria-label="Home">
        <BrandMark compact={isRTL ? true : false} />
      </a>
      <nav className="nav-links" aria-label="Primary">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="nav-link"
            data-active={active === s.id}
            onClick={go(s.id)}
          >
            {t.nav[s.id]}
          </a>
        ))}
        <button className="lang-switch" onClick={toggle} aria-label="Switch language">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
            <path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          {t.misc.langLabel}
        </button>
      </nav>
    </header>
  )
}

/* Scroll progress line at the very top */
export function ScrollProgress({ progressRef }) {
  return <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
}
