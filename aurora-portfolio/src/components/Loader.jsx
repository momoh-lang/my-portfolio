import React, { useEffect, useRef, useState } from 'react'
import { useLang } from '../i18n.jsx'

/* Cinematic preloader: animated brand glyph + progress track + Enter gate */
export default function Loader({ onReady, progress }) {
  const { t } = useLang()
  const [entering, setEntering] = useState(false)
  const wrap = useRef()

  useEffect(() => {
    if (entering) {
      const el = wrap.current
      el.style.transition = 'opacity 0.7s cubic-bezier(0.16,1,0.3,1), transform 0.7s cubic-bezier(0.16,1,0.3,1)'
      el.style.transform = 'scale(1.045)'
      el.style.opacity = '0'
      const id = setTimeout(() => onReady(), 700)
      return () => clearTimeout(id)
    }
  }, [entering, onReady])

  const pct = Math.min(100, Math.round(progress))

  return (
    <div className="loader" ref={wrap} role="status" aria-live="polite">
      <svg className="loader-logo" width="120" height="120" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="lg" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#7ce7ff" />
            <stop offset="1" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <path d="M60 16 L102 104 L60 84 L18 104 Z" stroke="url(#lg)" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="60" cy="16" r="4" fill="#7ce7ff" />
        <circle cx="102" cy="104" r="4" fill="#a78bfa" />
        <circle cx="18" cy="104" r="4" fill="#a78bfa" />
      </svg>
      <div className="loader-line">{t.loader.line} · {pct}%</div>
      <div className="loader-track">
        <div className="loader-bar" style={{ width: `${pct}%` }} />
      </div>
      <button
        className="btn btn-solid"
        onClick={() => setEntering(true)}
        disabled={pct < 100}
        style={{ opacity: pct < 100 ? 0 : 1, pointerEvents: pct < 100 ? 'none' : 'auto', transition: 'opacity 0.6s' }}
      >
        <span className="label">{t.loader.enter}</span>
      </button>
    </div>
  )
}
