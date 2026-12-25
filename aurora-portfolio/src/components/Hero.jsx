import { useEffect, useRef, useState } from 'react'
import { hero, nav, profile } from '../data/content.js'

const links = [
  { key: 'email', href: profile.links.email, label: 'Email', icon: 'mail' },
  { key: 'whatsapp', href: profile.links.whatsapp, label: 'WhatsApp', icon: 'phone' },
  { key: 'github', href: profile.links.github, label: 'GitHub', icon: 'github' }
]

function Icon({ name }) {
  if (name === 'mail') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    )
  }
  if (name === 'phone') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.9c-2.8.6-3.4-1.3-3.4-1.3-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5A4 4 0 0 1 6.6 7c-.1-.2-.4-1.2.1-2.4 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.2.2 2.2.1 2.4a4 4 0 0 1 1.1 2.8c0 3.9-2.4 4.8-4.6 5 .3.4.7 1.1.7 2.2v3.1c0 .3.2.6.7.5A10 10 0 0 0 12 2Z"
        fill="currentColor"
      />
    </svg>
  )
}

export default function Hero() {
  const [loaded, setLoaded] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    const id = requestAnimationFrame(() => setLoaded(true))
    return () => cancelAnimationFrame(id)
  }, [])

  // Slow depth on scroll: the name falls, the photo drifts. Matches the
  // reference where the camera settles after the curtain opens.
  useEffect(() => {
    const section = heroRef.current
    if (!section) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let frame = 0
    const update = () => {
      frame = 0
      const y = Math.min(window.scrollY, window.innerHeight)
      section.style.setProperty('--shift', y.toFixed(1))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero-sky" aria-hidden="true">
        <i /><i /><i /><i /><i /><i />
      </div>

      <div className={`hero-panel ${loaded ? 'is-in' : ''}`}>
        <img
          className="hero-photo"
          src={`${import.meta.env.BASE_URL}hero-room.jpg`}
          alt="A dark studio desk at night, two monitors with code and violet light"
          width="1600"
          height="864"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-grain" aria-hidden="true" />

        <span className="hero-badge" aria-hidden="true">MH</span>

        <p className="hero-kicker">{hero.meta}</p>

        <p className="hero-signature" aria-hidden="true">{hero.signature}</p>

        <div className="hero-right">
          <p className="hero-intro">{hero.intro}</p>
          <div className="hero-actions">
            <a className="btn btn-solid" href="#work">
              {hero.primaryCta}
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </a>
            <a className="btn btn-ghost" href="#contact">{hero.secondaryCta}</a>
          </div>
        </div>

        <ul className="hero-socials" aria-label="Contact links">
          {links.map((link) => (
            <li key={link.key}>
              <a
                href={link.href}
                aria-label={link.label}
                {...(link.key === 'github' ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              >
                <Icon name={link.icon} />
              </a>
            </li>
          ))}
        </ul>

        <div className="hero-floaters" aria-hidden="true">
          <i className="f f1" />
          <i className="f f2" />
          <i className="f f3" />
          <i className="f f4" />
          <i className="f f5" />
          <i className="f f6" />
        </div>

        <h1 className="hero-name">
          <span className="name-mask"><span>MOHAMED</span></span>
          <span className="name-mask"><span>HAFEZ</span></span>
        </h1>
      </div>

      <nav className="hero-nav" aria-label="Sections">
        {nav.map((item, index) => (
          <a key={item.id} href={`#${item.id}`}>
            <span>0{index + 1}</span>
            {item.label}
          </a>
        ))}
      </nav>
    </section>
  )
}
