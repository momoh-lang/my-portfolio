import React from 'react'

/**
 * Abstract interface previews for concept projects. These are hand-built DOM
 * sketches, not fake screenshots: when a real image arrives, set `project.preview`
 * and Projects.jsx renders it instead.
 */
export default function ProjectPreview({ kind, accent, label }) {
  return (
    <div className="pv" style={{ '--pv-accent': accent }} aria-hidden="true">
      <div className="pv-chrome">
        <span className="pv-dot" />
        <span className="pv-dot" />
        <span className="pv-dot" />
        <span className="pv-url">{label}</span>
      </div>
      <div className="pv-canvas">{renderKind(kind)}</div>
      <div className="pv-glow" />
    </div>
  )
}

function renderKind(kind) {
  switch (kind) {
    case 'commerce':
      return (
        <div className="pv-ui pv-commerce">
          <div className="pv-bar">
            <span className="pv-logo" />
            <span className="pv-navline" />
            <span className="pv-pill" />
          </div>
          <div className="pv-split">
            <div className="pv-copy">
              <span className="pv-head" />
              <span className="pv-head short" />
              <span className="pv-text" />
              <span className="pv-text short" />
              <span className="pv-cta" />
            </div>
            <div className="pv-product-hero">
              <span className="pv-jar" />
            </div>
          </div>
          <div className="pv-grid-4">
            {[0, 1, 2, 3].map((i) => (
              <div className="pv-card" key={i}>
                <span className="pv-thumb" />
                <span className="pv-line" />
                <span className="pv-price" />
              </div>
            ))}
          </div>
        </div>
      )
    case 'education':
      return (
        <div className="pv-ui pv-education">
          <div className="pv-bar">
            <span className="pv-logo" />
            <span className="pv-pill" />
          </div>
          <div className="pv-edu-body">
            <div className="pv-edu-rail">
              <span className="pv-line" />
              <span className="pv-line short" />
              <span className="pv-line active" />
              <span className="pv-line" />
              <span className="pv-line short" />
            </div>
            <div className="pv-edu-main">
              <span className="pv-head" />
              <span className="pv-text" />
              <div className="pv-video">
                <span className="pv-play" />
              </div>
              <div className="pv-lessons">
                <span className="pv-line" /><span className="pv-line short" /><span className="pv-line" />
              </div>
            </div>
            <div className="pv-edu-side">
              <span className="pv-ring" />
              <span className="pv-line short" />
              <span className="pv-line" />
            </div>
          </div>
        </div>
      )
    case 'restaurant':
      return (
        <div className="pv-ui pv-restaurant">
          <div className="pv-bar over">
            <span className="pv-logo" />
            <span className="pv-navline" />
            <span className="pv-pill" />
          </div>
          <div className="pv-rest-hero">
            <span className="pv-script" />
            <span className="pv-text center" />
            <span className="pv-cta light" />
          </div>
          <div className="pv-menu-cols">
            <div className="pv-menu-col">
              <span className="pv-line" /><span className="pv-line short" /><span className="pv-line" />
            </div>
            <div className="pv-menu-col">
              <span className="pv-line short" /><span className="pv-line" /><span className="pv-line short" />
            </div>
            <div className="pv-menu-plate" />
          </div>
        </div>
      )
    case 'dashboard':
      return (
        <div className="pv-ui pv-dashboard">
          <div className="pv-dash-rail">
            <span className="pv-logo" />
            <span className="pv-line active" />
            <span className="pv-line" />
            <span className="pv-line short" />
            <span className="pv-line" />
          </div>
          <div className="pv-dash-main">
            <div className="pv-dash-head">
              <span className="pv-head short" />
              <span className="pv-pill" />
            </div>
            <div className="pv-stats">
              {[0, 1, 2].map((i) => (
                <div className="pv-stat" key={i}>
                  <span className="pv-line short" />
                  <span className="pv-num" />
                  <span className="pv-trend" />
                </div>
              ))}
            </div>
            <div className="pv-chart">
              <svg viewBox="0 0 220 70" preserveAspectRatio="none">
                <path d="M0 58 L30 44 L60 50 L90 30 L120 36 L150 18 L180 24 L220 8" fill="none" stroke="var(--pv-accent)" strokeWidth="1.6" />
                <path d="M0 58 L30 44 L60 50 L90 30 L120 36 L150 18 L180 24 L220 8 L220 70 L0 70Z" fill="var(--pv-accent)" fillOpacity="0.12" />
              </svg>
              <div className="pv-bars">
                {[0.4, 0.65, 0.35, 0.8, 0.55, 0.9, 0.6].map((h, i) => (
                  <span key={i} style={{ height: `${h * 100}%` }} />
                ))}
              </div>
            </div>
            <div className="pv-table">
              {[0, 1, 2].map((i) => (
                <div className="pv-row" key={i}>
                  <span /><span /><span /><span />
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    case 'ai':
      return (
        <div className="pv-ui pv-ai">
          <div className="pv-bar">
            <span className="pv-logo" />
            <span className="pv-pill" />
          </div>
          <div className="pv-ai-body">
            <div className="pv-ai-rail">
              <span className="pv-line active" />
              <span className="pv-line" />
              <span className="pv-line short" />
            </div>
            <div className="pv-ai-chat">
              <div className="pv-bubble user"><span /></div>
              <div className="pv-bubble bot">
                <span /><span /><span className="short" />
                <em className="pv-cite">01 · 02</em>
              </div>
              <div className="pv-bubble user short"><span /></div>
              <div className="pv-input">
                <span className="pv-line" />
                <span className="pv-send" />
              </div>
            </div>
          </div>
        </div>
      )
    case 'corporate':
    default:
      return (
        <div className="pv-ui pv-corporate">
          <div className="pv-bar">
            <span className="pv-logo" />
            <span className="pv-navline" />
            <span className="pv-pill" />
          </div>
          <div className="pv-hero-copy">
            <span className="pv-eyebrow" />
            <span className="pv-head" />
            <span className="pv-head short" />
            <span className="pv-text" />
            <span className="pv-cta" />
          </div>
          <div className="pv-cards-3">
            {[0, 1, 2].map((i) => (
              <div className="pv-card" key={i}>
                <span className="pv-ico" />
                <span className="pv-line" />
                <span className="pv-line short" />
              </div>
            ))}
          </div>
        </div>
      )
  }
}
