/* Company detail screen for the Haus Fund investor portal */

function CompanyDetail({ company, onBack }) {
  const { Button, Badge, StatCard, initialsOf } = window.HausFundDesignSystem_a048b8;
  const { Icon } = window;
  const all = window.PORTFOLIO_COMPANIES || [];
  const position = all.findIndex(c => c.id === company.id) + 1;
  const founders = (company.founders || '').split(',').map(f => f.trim()).filter(Boolean);
  const metrics = company.metrics || [];

  return (
    <div>
      <header className="pg-head">
        <div style={{ width: '100%' }}>
          <button type="button" className="back" onClick={onBack}>
            <Icon name="chevron-left" size={16} /> Back to portfolio
          </button>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
            <div className="co-head">
              <span className="mono mono-lg" aria-hidden="true">{company.initials}</span>
              <div>
                <h1 className="pg-title">{company.name}</h1>
                <div className="chips">
                  <Badge>{company.stage}</Badge>
                  <Badge>{company.sector}</Badge>
                  {company.house && <Badge>{company.house}</Badge>}
                  {company.location && (
                    <span className="loc"><Icon name="map-pin" size={14} color="var(--ink-2)" /> {company.location}</span>
                  )}
                </div>
              </div>
            </div>
            <div className="pg-actions">
              {company.website && (
                <a className="btn btn-s" href={'https://' + company.website} target="_blank" rel="noopener"><Icon name="external-link" size={16} /> Visit {company.website}</a>
              )}
              <Button variant="primary" size="sm">Add update</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="pg-body">
        <section aria-label="Investment figures" className="grid4">
          <StatCard label="Haus entry" value={company.invested} subvalue={company.entryNote} />
          <StatCard label="Last valuation" value={company.valuation || 'Not disclosed'} subvalue={company.valuation ? 'Founder-reported' : 'Ownership to confirm'} />
          <StatCard label="Cohort" value={company.cohort} subvalue={company.status.charAt(0).toUpperCase() + company.status.slice(1)} />
          <StatCard label="Portfolio company" value={position > 0 ? '#' + position : '#'} subvalue={'of ' + all.length + ' companies'} />
        </section>

        <div className="split">
          <section className="card" aria-labelledby="overview-h">
            <h2 id="overview-h" className="sec-title" style={{ marginBottom: 12 }}>Overview.</h2>
            <p className="prose">{company.description}</p>
          </section>
          {metrics.length > 0 && (
            <section className="card" aria-label="Company metrics">
              <h2 className="sec-title" style={{ marginBottom: 4 }}>Signal.</h2>
              <p className="data" style={{ marginBottom: 12 }}>Founder-reported, not independently verified.</p>
              {metrics.map((m, i) => (
                <div key={i} className="kv">
                  <span>{m.label}</span>
                  <span className="kv-v">{m.value}</span>
                </div>
              ))}
            </section>
          )}
        </div>

        {founders.length > 0 && (
          <section className="card" aria-labelledby="founders-h">
            <h2 id="founders-h" className="sec-title" style={{ marginBottom: 16 }}>Founders.</h2>
            <div className="people">
              {founders.map((founder, i) => (
                <div key={i} className="person">
                  <span className="mono mono-round" aria-hidden="true">{initialsOf(founder)}</span>
                  {founder}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

window.CompanyDetail = CompanyDetail;
