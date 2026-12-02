/* Dashboard screen: fund overview for the Haus Fund investor portal */

function Dashboard({ onSelectCompany, onNavigate }) {
  const { Button, StatCard } = window.HausFundDesignSystem_a048b8;
  const { Icon } = window;
  const all = window.PORTFOLIO_COMPANIES || [];
  const companies = all.filter(c => c.metrics && c.metrics.length >= 2).slice(0, 4);
  const activity = window.ACTIVITY || [];
  const fund = window.FUND || {};
  const toneClass = { positive: 'is-positive', warning: 'is-warning', negative: 'is-negative', neutral: 'is-neutral' };

  return (
    <div>
      <header className="pg-head">
        <div>
          <h1 className="pg-title">Dashboard.</h1>
          <div className="pg-meta">{fund.name}, as of {fund.asOf}</div>
        </div>
        <Button variant="primary" size="sm" onClick={() => onNavigate('deal-flow')}>
          <Icon name="plus" size={16} /> New deal
        </Button>
      </header>

      <div className="pg-body">
        <section aria-label="Fund figures" className="grid4">
          <StatCard label="Fund size" value={fund.size} subvalue={fund.name} />
          <StatCard label="Deployed" value={fund.deployed} subvalue="No fund capital deployed yet" />
          <StatCard label="Companies backed" value={String(fund.companiesBacked)} subvalue="Cohort 0 to Fall 2026" />
          <StatCard label="Reported value" value={fund.reportedValue} subvalue={fund.reportedCompanies + ' companies, unrealized'} />
        </section>
        <p className="data">Reported value is the sum of last-round marks for the {fund.reportedCompanies} companies in the formal track record, which have raised {fund.reportedRaised}. Paper value is {fund.paperValueChange}. Not a mark of fund holdings.</p>

        <section aria-labelledby="recent-h">
          <div className="sec-row">
            <h2 id="recent-h" className="sec-title">Strongest signal.</h2>
            <button type="button" className="linkbtn" onClick={() => onNavigate('portfolio')}>View all</button>
          </div>
          <div className="grid4 cos">
            {companies.map(co => <MiniCompanyCard key={co.id} company={co} onClick={() => onSelectCompany(co)} />)}
          </div>
        </section>

        <section aria-labelledby="activity-h">
          <div className="sec-row">
            <h2 id="activity-h" className="sec-title">Activity.</h2>
          </div>
          <p className="data" style={{ marginBottom: 12 }}>Company figures are founder-reported and not independently verified.</p>
          <ul className="card list" style={{ listStyle: 'none' }}>
            {activity.map((item, i) => (
              <li key={i} className="list-row">
                <span className={'list-ic ' + (toneClass[item.tone] || 'is-neutral')}>
                  <Icon name={item.icon} size={16} />
                </span>
                <span className="list-text">{item.text}</span>
                <span className="list-time">{item.time}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function MiniCompanyCard({ company, onClick }) {
  const { Badge } = window.HausFundDesignSystem_a048b8;
  return (
    <button type="button" className="card co-card" onClick={onClick}>
      <span className="co-top">
        <span className="mono" aria-hidden="true">{company.initials}</span>
        <Badge>{company.stage}</Badge>
      </span>
      <span style={{ display: 'block' }}>
        <span className="co-name" style={{ display: 'block' }}>{company.name}</span>
        <span className="co-line" style={{ display: 'block' }}>{company.tagline}</span>
      </span>
      <span className="co-foot">
        <span className="co-amt">{company.metrics[0] ? company.metrics[0].value : company.invested}</span>
        <span className="data">{company.metrics[0] ? company.metrics[0].label : company.cohort}</span>
      </span>
    </button>
  );
}

window.Dashboard = Dashboard;
