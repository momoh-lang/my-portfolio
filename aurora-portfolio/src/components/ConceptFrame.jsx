/** Stylised interface mock-ups drawn in markup: no fake screenshots. */
export default function ConceptFrame({ kind, title }) {
  return (
    <div className={`frame frame-${kind}`} role="img" aria-label={`Interface mock-up: ${title}`}>
      <div className="frame-chrome">
        <span className="frame-dots"><i /><i /><i /></span>
        <span className="frame-url">{title.toLowerCase().replace(/\s+/g, '-')}.site</span>
      </div>
      <div className="frame-body">
        {kind === 'corporate' && (
          <div className="mock mock-corporate">
            <div className="mock-bar"><b /><span /><span /><span /></div>
            <div className="mock-hero">
              <div className="mock-copy">
                <i className="l1" /><i className="l2" /><i className="l3" />
                <em />
              </div>
              <div className="mock-orb" />
            </div>
            <div className="mock-row">
              <div /><div /><div />
            </div>
          </div>
        )}

        {kind === 'commerce' && (
          <div className="mock mock-commerce">
            <div className="mock-bar"><b /><span /><span /><span /></div>
            <div className="mock-grid">
              {[0, 1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="mock-product">
                  <span />
                  <i />
                  <em />
                </div>
              ))}
            </div>
          </div>
        )}

        {kind === 'education' && (
          <div className="mock mock-education">
            <aside>
              <b />
              <span /><span className="on" /><span /><span />
            </aside>
            <div className="mock-lesson">
              <i className="l1" /><i className="l2" />
              <div className="mock-progress"><span /></div>
              <i /><i className="short" />
              <div className="mock-next" />
            </div>
          </div>
        )}

        {kind === 'restaurant' && (
          <div className="mock mock-restaurant">
            <div className="mock-photo">
              <b>KIN &amp; TABLE</b>
              <em>Kitchen — open daily</em>
            </div>
            <ul>
              <li><span /> <i /></li>
              <li><span /> <i /></li>
              <li><span /> <i /></li>
              <li><span /> <i /></li>
            </ul>
          </div>
        )}

        {kind === 'dashboard' && (
          <div className="mock mock-dashboard">
            <aside><b /><span /><span /><span /></aside>
            <div className="mock-dash">
              <div className="mock-kpis"><div /><div /><div /></div>
              <div className="mock-chart">
                {[38, 62, 44, 78, 55, 88, 70, 96].map((h, n) => (
                  <span key={n} style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="mock-rows"><i /><i /><i /></div>
            </div>
          </div>
        )}

        {kind === 'ai' && (
          <div className="mock mock-ai">
            <div className="mock-chat">
              <p className="me">Summarise this brief.</p>
              <p className="bot"><span /><span /><span className="short" /></p>
              <p className="me small">Add the timeline.</p>
              <p className="bot"><span /><span className="short" /></p>
            </div>
            <div className="mock-input"><i /> <b /></div>
          </div>
        )}
      </div>
    </div>
  )
}
