/* Shared data for the Haus Fund investor portal.
 *
 * Sources (as of November 2026):
 * - "03 — Portfolio Company List" (Google Sheet): companies, founders, cohort,
 *   sector, stage, status, Haus entry, one-liner, website.
 * - "03 — Portfolio Overview" (Google Doc): track record, strongest signal.
 * - Haus Fund LP Deck v6.2, slides 12 and 13: portfolio updates, paper value.
 * Company metrics are founder-reported and unverified. Valuations are shown
 * only where a source states one; ownership is still to confirm for every company.
 * Only the 4 running houses appear here. Planned houses are never shown. */

const HOUSES = [
  { id: 'punk', name: 'PunkHaus', city: 'San Francisco', thesis: 'Early-stage biotech', color: '#c2410c', bg: '#f8d3bf' },
  { id: 'fem',  name: 'FemHaus',  city: 'San Francisco', thesis: 'All-female biotech',  color: '#7a3790', bg: '#ebd3f0' },
  { id: 'safe', name: 'SafeHaus', city: 'San Francisco', thesis: 'Biosecurity',         color: '#9a5b1e', bg: '#f2dcb8' },
  { id: 'cell', name: 'CellHaus', city: 'Kobe',          thesis: 'Cell therapy',        color: '#2a587a', bg: '#c4d8e8' },
];

const FUND = {
  name: 'Haus Fund I',
  size: '$20M',
  deployed: '$0',
  companiesBacked: 43,
  reportedCompanies: 17,
  reportedRaised: '~$26M',
  reportedValue: '~$132M',
  paperValueChange: '+27% since January 2026',
  asOf: 'November 2026',
};

const ENTRY = '$10K SAFE';
const ENTRY_NOTE = '+ 1% advisory';

/* [name, founders, cohort, sector, stage, status, one-liner, website, house] */
const ROWS = [
  ['Constellation', 'Avery Krieger', 'Cohort 0', 'Not tagged', 'Idea/early', 'active', 'A foundation model of human state: multimodal human-state modeling.', '', null],
  ['Muse Bio', 'Juliette Humer', 'Cohort 0', 'Consumer', 'Pre-seed', 'active', 'Stem cells and a cell-free secretome from menstrual blood, for skincare and regenerative research.', 'mycells.bio', null],
  ['Zeon Systems', 'Brontë Kolar, Tahir', 'Cohort 0', 'Lab automation', 'Idea/early', 'active', 'Turns natural language into real-time lab automation.', 'zeonsystems.ai', null],
  ['Auctum Technologies', 'Robin Sayer', 'Spring 2026', 'Lab automation', 'Pre-seed', 'active', 'A micro organ-perfusion system for rapid testing of drug toxicity on liver organoids.', '', null],
  ['Broadcast Bio', 'Akash Arunabharathi', 'Spring 2026', 'Techbio / AI', 'Pre-seed', 'active', 'Nanobodies that detect and measure cancer exosomes.', '', null],
  ['Experiential Labs', 'Silen Naihin', 'Spring 2026', 'Techbio / AI', 'Idea/early', 'active', 'An AI gateway: flat-priced access to about 973 models with failover.', '', null],
  ['Heelbent', 'Alex Gener', 'Spring 2026', 'Therapeutics', 'Pre-seed', 'active', 'Evolution-proof antivirals, starting with HIV.', '', null],
  ['Hypervariant', 'Christian Clough', 'Spring 2026', 'Neurotech', 'Pre-seed', 'returning', 'Migratory chimeric neurons for brain replacement.', '', null],
  ['NUTR1L1NK', 'Sasikanth C', 'Spring 2026', 'Biomanufacturing', 'Idea/early', 'active', 'Bio-AI precision nutrients.', 'nutr1l1nk.com', null],
  ['Origenity', '', 'Spring 2026', 'Techbio / AI', 'Pre-seed', 'active', 'AI-driven cell design: genetic programming of optimized cell states.', 'origenity.com', null],
  ['Plasma Bioworks', '', 'Spring 2026', 'Biomanufacturing', 'Seed', 'active', 'Growing plasma without donors: a cheaper, faster replacement for fetal bovine serum.', 'plasmabioworks.com', null],
  ['Snova', 'Alvaro de Obeso, Dora Gutierrez', 'Spring 2026', 'Biomanufacturing', 'Pre-seed', 'active', 'Natural melanin and materials from upcycled agave (tequila) waste.', 'e-snova.com', null],
  ['The Peptide Company', 'Kshitij Garg', 'Spring 2026', 'Techbio / AI', 'Idea/early', 'active', 'Peptides to maintain muscle mass in aging (sarcopenia).', '', null],
  ['Timeless Way', '', 'Spring 2026', 'Techbio / AI', 'Pre-seed', 'active', 'Teaching machines to smell.', '', null],
  ['Varosync', 'Harry Kabodha', 'Spring 2026', 'Techbio / AI', 'Pre-seed', 'active', 'Fern: an evidence engine testing why earlier drugs failed, before capital is committed.', 'varosync.com', null],
  ['Veya', 'Abby Holland', 'Spring 2026', "Women's health", 'Pre-seed', 'returning', "Making sense of women's health data so you don't have to.", 'go-go-gaia.com', null],
  ['Autology', 'Ria Arora', 'Summer 2026', 'Biomanufacturing', 'Idea/early', 'active', 'Bioprinting tissues.', '', null],
  ['BEKALO', 'El Hadji Ousmane Fall', 'Summer 2026', 'Wearables', 'Pre-seed', 'active', 'A sweat-biosensing wearable measuring cortisol and other biomarkers for real-time physiology monitoring in athletes and chronic illness.', 'bekalo.io', null],
  ['Caligenia', 'Nicolas Barbarosch', 'Summer 2026', 'Ag / climate', 'Seed', 'active', 'Turns chicken manure into carbon-negative fertilizer, paid on both ends, with a 3x return for crop producers.', 'caligenia.com', null],
  ['Cane', 'Johanna Kurwitz', 'Summer 2026', 'Consumer health', 'Pre-seed', 'active', 'An AI agent for cognitive performance grounded in autonomic biology, for individuals and org dashboards.', '', null],
  ['Cassandra', 'Yustynn Panicker', 'Summer 2026', 'Techbio / AI', 'Idea/early', 'active', 'An agentic verification layer.', '', null],
  ['GravitateBio', 'Vance Alexander', 'Summer 2026', 'Therapeutics', 'Pre-seed', 'active', 'Exosome therapeutics from centenarian stem cells cultured under microgravity.', 'gravitate.bio', null],
  ['Heli Bio', 'Eda Alp', 'Summer 2026', "Women's health", 'Pre-seed', 'active', 'Precision medicine for male fertility: systemic and reproductive biomarkers for personalized sperm-health protocols.', 'heli.bio', null],
  ['Infera Bio', 'Troy Zhang, Chloe Sow', 'Summer 2026', 'Lab automation', 'Seed', 'active', 'Control lab instruments with natural language.', 'infera.bio', null],
  ['Learning and Memory Lab', '', 'Summer 2026', 'Techbio / AI', 'Pre-seed', 'active', "Infrastructure that captures and reuses a team's expert judgment: a bridge between human and agent memory.", '', null],
  ['Mesengenic AI', 'Tobi Baruwa', 'Summer 2026', 'Techbio / AI', 'Idea/early', 'active', 'AI-directed evolution for protein design.', '', null],
  ['Naria Sciences', 'Pavlína Koutecká', 'Summer 2026', 'Techbio / AI', 'Idea/early', 'active', 'Olfactory intelligence: a foundation model mapping molecular structure to human physiological and emotional response.', '', null],
  ['Nitroduck', 'Matej, Matúš, Miro', 'Summer 2026', 'Ag / climate', 'Seed', 'active', 'CRISPR through pollen to design traits into any crop.', 'nitroduck.tech', null],
  ['Omnalis', 'Liz Wells, Siobhan Cronin', 'Summer 2026', 'Regulatory / clinical', 'Idea/early', 'active', 'Applied AI research lab for FDA regulatory reasoning.', 'omnalis.tech', null],
  ['Reflect', 'Rumeesa Rais', 'Summer 2026', 'Consumer health', 'Pre-seed', 'active', 'Finds the cause of a skin flare-up first and prevents the next one, through an iOS app plus a smart mirror.', 'thereflectx.com', null],
  ['Tacit', 'Jasmin Kaur, Muhammad Usman Farooq', 'Summer 2026', 'Lab automation', 'Idea/early', 'split', 'The Tacit team split: Jasmin Kaur continues Tacit Machines (physical AI for the wet lab), and Muhammad Usman Farooq is building a new stealth company in AI for antibody design.', '', null],
  ['A51', 'Marina Katava', 'Fall 2026', 'Regenerative medicine', 'Pre-seed', 'active', 'An RNA control layer for biology that programs cells to grow stable microvasculature, the main bottleneck in regenerative medicine.', 'a51tx.com', null],
  ['Aeon', 'Eric Jing Mockler, Karen Sachs', 'Fall 2026', 'Lab automation', 'Pre-seed', 'active', 'Open-hardware instruments that keep cells alive on a robot and learn which conditions make them work.', 'aeon.science', 'CellHaus'],
  ['Avenyx', 'Parth Shinde', 'Fall 2026', 'Biomanufacturing', 'Pre-seed', 'active', 'A tissue-processing platform that separates biological tissue while preserving the native extracellular matrix, starting with clinical-grade Type I collagen.', 'avenyx.bio', 'CellHaus'],
  ['Erdaya', 'Pedro Lovatt Garcia', 'Fall 2026', 'Techbio / AI', 'Pre-seed', 'active', 'Automated design, screening, and validation of novel peptides, aimed at 21st-century consumer goods.', 'erdaya.com', null],
  ['GloGlo', 'Marie Schneegans, Michael Fester, Anil Bhushan', 'Fall 2026', 'Therapeutics', 'Idea/early', 'active', 'AI-designed drugs for autoimmune disease, aimed at a driver shared by type 1 diabetes, lupus, rheumatoid arthritis, and MS.', 'gloglo.com', null],
  ['HALOS Biosciences', 'Dominique Darvas, Eloi Chouvet, Jonas', 'Fall 2026', 'Longevity', 'Pre-seed', 'active', '"Rejuvenation in a dish": fetal plasma and cell-rejuvenation science aimed at reversing aging, built with a Japanese cultured-cell partner.', 'halos.bio', 'CellHaus'],
  ['Mutanex', 'Saiful Khan, Isha', 'Fall 2026', 'Precision medicine', 'Pre-seed', 'active', 'A precision-medicine digital twin: it reads your lab reports over time and tells you which tests to do next, and why.', 'mutanex.com', null],
  ['Santé', 'Mirelle Peirrera, Rodrigo', 'Fall 2026', 'Biosecurity', 'Pre-seed', 'active', 'Predictive intelligence for catastrophic biological risk.', 'santehealth.co', 'SafeHaus'],
  ['Vetra', 'Lakshraj Doshi, Rishab Doshi', 'Fall 2026', 'Animal health', 'Pre-seed', 'active', 'Tests human drug targets against the same disease as it occurs naturally in dogs and cats, before a drug reaches people.', 'heyvetra.tech', null],
  ['Vyona Health', 'Julie Vaughn', 'Fall 2026', "Women's health", 'Pre-seed', 'active', "The measurement layer for menstrual health, turning an overlooked sample into women's-health diagnostics.", 'vyonahealth.com', null],
  ['Probabilistic Biology', 'Max Koko', 'To confirm', 'CRO', 'Pre-seed', 'active', 'A mouse-study CRO building toward a virtual mouse via physics-based measurement.', '', null],
  ['Radinate', 'Ketan Dayma', 'To confirm', 'Not tagged', 'Idea/early', 'supported', 'An orchestration and benchmarking layer for radiology AI.', '', null],
];

/* Founder-reported signal (Portfolio Overview, November 2026; LP deck v6.2, September 2026). */
const SIGNAL = {
  'Nitroduck':    { valuation: null, metrics: [{ label: 'Contracting', value: '$750K' }, { label: 'LOIs', value: '13' }, { label: 'Y Combinator', value: 'F26' }, { label: 'Round', value: 'Raising seed' }] },
  'Santé':        { valuation: null, metrics: [{ label: 'Government LOIs', value: '$2.6M' }, { label: 'First insurance customer', value: '1.3M lives' }, { label: 'Deployment', value: '2026 FIFA World Cup' }, { label: 'Raising', value: '$2M' }] },
  'Omnalis':      { valuation: null, metrics: [{ label: 'Raising', value: '$600K' }, { label: 'Revenue', value: 'Paid pilots' }, { label: 'Benchmark', value: 'Scored against FDA decisions' }] },
  'Infera Bio':   { valuation: null, metrics: [{ label: 'LOIs in 10 days', value: '$8.5M' }, { label: 'Y Combinator', value: 'Yes' }] },
  'Caligenia':    { valuation: null, metrics: [{ label: 'Purchase pipeline', value: '~5M acres' }, { label: 'Round', value: 'Raising seed' }] },
  'Varosync':     { valuation: null, metrics: [{ label: 'Round', value: 'Raising $3.5M' }] },
  'NUTR1L1NK':    { valuation: '$10M', metrics: [{ label: 'Revenue', value: 'Yes' }] },
  'Timeless Way': { valuation: null, metrics: [{ label: 'Working with', value: 'Berkeley, Caltech, Pentagon' }] },
};

const initialsFor = name => name.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const slug = name => name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const PORTFOLIO_COMPANIES = ROWS.map(([name, founders, cohort, sector, stage, status, tagline, website, house]) => {
  const sig = SIGNAL[name] || { valuation: null, metrics: [] };
  return {
    id: slug(name), name, initials: initialsFor(name),
    tagline, description: tagline, sector, stage, status, house,
    founders, website, cohort,
    invested: ENTRY, entryNote: ENTRY_NOTE, date: cohort,
    valuation: sig.valuation, metrics: sig.metrics,
    location: null,
  };
});

/* The live pipeline is kept in the Haus Fund OS (Airtable); none is loaded here. */
const DEAL_FLOW = [];

/* tone: positive | warning | negative | neutral */
const ACTIVITY = [
  { icon: 'calendar',    text: 'Fall 2026 cohort moved in: 10 companies, Sept 15 to Dec 12',                    time: 'Sept 2026', tone: 'neutral' },
  { icon: 'trending-up', text: 'Paper portfolio value up 27% since January, with $0 of fund capital deployed',   time: 'Sept 2026', tone: 'positive' },
  { icon: 'check',       text: 'Infera Bio gathered $8.5M in LOIs within 10 days of launch',                      time: 'Nov 2026',  tone: 'positive' },
  { icon: 'check',       text: 'Santé signed its first insurance customer, covering 1.3M lives',                  time: 'Nov 2026',  tone: 'positive' },
  { icon: 'check',       text: 'Nitroduck joined Y Combinator F26',                                               time: 'Nov 2026',  tone: 'positive' },
];

window.HOUSES               = HOUSES;
window.FUND                 = FUND;
window.PORTFOLIO_COMPANIES  = PORTFOLIO_COMPANIES;
window.DEAL_FLOW            = DEAL_FLOW;
window.ACTIVITY             = ACTIVITY;
