import { useEffect, useState } from 'react'
import { hero, nav, profile } from '../data/content.js'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.documentElement.classList.add('menu-open')
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className={`bar ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="bar-inner">
        <a className="bar-name" href="#home" onClick={() => setOpen(false)}>
          {profile.name}
        </a>

        <p className="bar-status">
          <span className="status-dot" aria-hidden="true" />
          {hero.availability.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>

        <nav className="bar-links" aria-label="Primary">
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`}>{item.label}</a>
          ))}
        </nav>

        <a className="bar-cta" href="#contact">Let’s talk</a>

        <button
          type="button"
          className="bar-toggle"
          aria-expanded={open}
          aria-controls="bar-panel"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className="bar-panel" id="bar-panel" hidden={!open}>
        {nav.map((item, index) => (
          <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>
            <span>0{index + 1}</span>
            {item.label}
          </a>
        ))}
        <a className="bar-panel-mail" href={profile.links.email}>{profile.email}</a>
      </div>
    </header>
  )
}
