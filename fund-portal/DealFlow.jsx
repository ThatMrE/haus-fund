/* Deal flow pipeline screen for the Haus Fund investor portal */

function DealFlow() {
  const { Button } = window.HausFundDesignSystem_a048b8;
  const { Icon } = window;
  const deals = window.DEAL_FLOW || [];

  const stages = [
    { id: 'submitted',  label: 'Submitted' },
    { id: 'screening',  label: 'Screening' },
    { id: 'diligence',  label: 'Due diligence' },
    { id: 'term-sheet', label: 'Term sheet' },
  ];

  const dealsByStage = stages.reduce((acc, s) => {
    acc[s.id] = deals.filter(d => d.stage === s.id);
    return acc;
  }, {});

  return (
    <div>
      <header className="pg-head">
        <div>
          <h1 className="pg-title">Deal flow.</h1>
          <div className="pg-meta">{deals.length} {deals.length === 1 ? 'deal' : 'deals'} loaded</div>
        </div>
        <div className="pg-actions">
          <Button variant="secondary" size="sm"><Icon name="filter" size={16} /> Filter</Button>
          <Button variant="primary" size="sm"><Icon name="plus" size={16} /> Add deal</Button>
        </div>
      </header>

      <div className="pg-body">
        {deals.length === 0 && (
          <p className="empty" style={{ marginBottom: 16 }}>No deals are loaded here yet. The live pipeline is kept in the Haus Fund OS in Airtable; add a deal to a stage below to start one here.</p>
        )}
        <div className="board">
          {stages.map(stage => (
            <section key={stage.id} className="col" aria-labelledby={'st-' + stage.id}>
              <div className="col-head">
                <h2 id={'st-' + stage.id} className="label">{stage.label}</h2>
                <span className="data">{dealsByStage[stage.id].length}</span>
              </div>
              {dealsByStage[stage.id].map(deal => <DealCard key={deal.id} deal={deal} />)}
              <button type="button" className="add"><Icon name="plus" size={14} /> Add to {stage.label.toLowerCase()}</button>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

function DealCard({ deal }) {
  const leadInitials = deal.lead.split(' ').filter(Boolean).map(w => w[0]).join('').toUpperCase();
  return (
    <article className="card deal">
      <h3 className="deal-name">{deal.name}</h3>
      <div className="deal-sector">{deal.sector}{deal.house ? ', ' + deal.house : ''}</div>
      <div className="deal-foot">
        <span className="data">{deal.date}</span>
        <span className="mono mono-round" style={{ width: 28, height: 28, fontSize: 11 }} title={'Lead: ' + deal.lead} aria-label={'Lead: ' + deal.lead}>
          {leadInitials}
        </span>
      </div>
    </article>
  );
}

window.DealFlow = DealFlow;
