/* Sidebar navigation for the Haus Fund investor portal.
 * Paper panel, emerald Haus Fund logo, forest only on the active item. */

function Sidebar({ activeScreen, onNavigate }) {
  const { Icon } = window;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard',        icon: 'layout-dashboard' },
    { id: 'portfolio', label: 'Portfolio',        icon: 'briefcase' },
    { id: 'deal-flow', label: 'Deal flow',        icon: 'git-branch' },
    { id: 'reports',   label: 'Reports',          icon: 'file-text' },
    { id: 'lps',       label: 'Limited partners', icon: 'users' },
  ];

  // On phones the nav is a horizontal strip: keep the active item in view.
  const navRef = React.useRef(null);
  React.useEffect(() => {
    const el = navRef.current && navRef.current.querySelector('[aria-current="page"]');
    if (el && navRef.current.scrollWidth > navRef.current.clientWidth) {
      navRef.current.scrollLeft = el.offsetLeft - 16;
    }
  }, [activeScreen]);

  return (
    <aside className="side">
      <a className="side-logo" href="/" aria-label="Haus home">
        <img src="/assets/brand/haus-fund-emerald.svg" alt="Haus Fund" width="88" height="70" />
      </a>

      <nav className="side-nav" aria-label="Portal" ref={navRef}>
        {navItems.map(item => (
          <button key={item.id} type="button" className="nav-btn"
            aria-current={activeScreen === item.id ? 'page' : undefined}
            onClick={() => onNavigate(item.id)}>
            <Icon name={item.icon} size={18} />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Fund summary, from window.FUND in Data.jsx */}
      <div className="side-fund">
        <span className="label">{(window.FUND || {}).name}</span>
        <div className="side-fund-v">{(window.FUND || {}).size}</div>
        <div className="data">{(window.FUND || {}).deployed} deployed<br />{(window.FUND || {}).companiesBacked} companies backed</div>
      </div>

      <div className="side-foot">
        <button type="button" className="nav-btn" onClick={() => {}}>
          <Icon name="settings" size={18} />
          Settings
        </button>
      </div>
    </aside>
  );
}

window.Sidebar = Sidebar;
