/* Portfolio list screen: all portfolio companies */

function Portfolio({ onSelectCompany }) {
  const { Badge } = window.HausFundDesignSystem_a048b8;
  const { Icon } = window;
  const companies = window.PORTFOLIO_COMPANIES || [];

  const [query, setQuery] = React.useState('');
  const [sectorFilter, setSectorFilter] = React.useState('All');

  const sectors = ['All', ...Array.from(new Set(companies.map(c => c.sector)))];
  const q = query.trim().toLowerCase();
  const filtered = companies.filter(c =>
    (sectorFilter === 'All' || c.sector === sectorFilter) &&
    (q === '' || c.name.toLowerCase().includes(q) || c.sector.toLowerCase().includes(q))
  );

  return (
    <div>
      <header className="pg-head">
        <div>
          <h1 className="pg-title">Portfolio.</h1>
          <div className="pg-meta">{filtered.length} {filtered.length === 1 ? 'company' : 'companies'}</div>
        </div>
        <div className="toolbar">
          <div className="search">
            <Icon name="search" size={16} color="var(--ink-2)" />
            <input className="input" type="search" value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Search companies" aria-label="Search companies" />
          </div>
          <div className="filters" role="group" aria-label="Filter by sector">
            {sectors.map(s => (
              <button key={s} type="button" className="fbtn" aria-pressed={sectorFilter === s}
                onClick={() => setSectorFilter(s)}>{s}</button>
            ))}
          </div>
        </div>
      </header>

      <div className="pg-body">
        <div className="card tbl-card">
          <div className="tbl-wrap">
            <table className="tbl">
              <thead>
                <tr>
                  <th scope="col">Company</th>
                  <th scope="col">Sector</th>
                  <th scope="col">Stage</th>
                  <th scope="col">Haus entry</th>
                  <th scope="col">Cohort</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(co => <PortfolioRow key={co.id} company={co} onClick={() => onSelectCompany(co)} Badge={Badge} />)}
              </tbody>
            </table>
            {filtered.length === 0 && <p className="empty">No companies match that search. Clear the search or pick another sector.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

function PortfolioRow({ company, onClick, Badge }) {
  return (
    <tr onClick={onClick}>
      <td>
        <div className="co-cell">
          <span className="mono" aria-hidden="true">{company.initials}</span>
          <div>
            <button type="button" onClick={e => { e.stopPropagation(); onClick(); }}>{company.name}</button>
            <span className="data">{company.house || company.tagline}</span>
          </div>
        </div>
      </td>
      <td>{company.sector}</td>
      <td><Badge>{company.stage}</Badge></td>
      <td className="num" style={{ color: 'var(--ink-1)' }}>{company.invested}</td>
      <td className="num">{company.date}</td>
    </tr>
  );
}

window.Portfolio = Portfolio;
