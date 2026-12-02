/* LocalComponents.jsx: small v3.1 components for the Haus Fund investor portal.
 * They render the shared classes from /assets/css/site.css (.btn, .chip, .card,
 * .label, .input, .select) plus the portal styles in index.html.
 * The old variant names (forest, bronze, steel, ...) are still accepted so
 * older callers do not crash; they all map to the v3.1 look. */

function cx(...names) { return names.filter(Boolean).join(' '); }

function Button({ children, variant = 'primary', size = 'md', disabled = false, onClick, fullWidth = false, type = 'button' }) {
  const isPrimary = variant === 'primary' || variant === 'forest';
  return (
    <button type={type} disabled={disabled} onClick={disabled ? undefined : onClick}
      className={cx('btn', isPrimary ? 'btn-p' : 'btn-s', size === 'sm' && 'btn-sm')}
      style={{ width: fullWidth ? '100%' : undefined, opacity: disabled ? 0.45 : undefined, cursor: disabled ? 'not-allowed' : undefined }}>
      {children}
    </button>
  );
}

/* Badge and Tag both render the v3.1 chip: DM Mono, uppercase, 4px corners, neutral tint. */
function Badge({ children }) {
  return <span className="chip">{children}</span>;
}

function Tag({ children, onRemove, onClick }) {
  const { Icon } = window;
  return (
    <span className="chip" onClick={onClick} style={{ cursor: onClick ? 'pointer' : undefined, gap: 6 }}>
      {children}
      {onRemove && (
        <button type="button" aria-label="Remove" onClick={e => { e.stopPropagation(); onRemove(); }}
          style={{ display: 'flex', padding: 0, border: 0, background: 'none', color: 'inherit', cursor: 'pointer' }}>
          <Icon name="x" size={12} />
        </button>
      )}
    </span>
  );
}

function initialsOf(name) {
  return name ? name.split(' ').filter(w => w && !w.includes('.')).slice(0, 2).map(w => w[0]).join('').toUpperCase() : '?';
}

function Avatar({ name, src, size = 'md', shape = 'circle' }) {
  const dims = { xs: 24, sm: 32, md: 40, lg: 56, xl: 72 };
  const dim = dims[size] || 40;
  return (
    <div className={cx('mono', shape === 'circle' && 'mono-round')} style={{ width: dim, height: dim, overflow: 'hidden' }}>
      {src ? <img src={src} alt={name || ''} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : initialsOf(name)}
    </div>
  );
}

function Card({ children, className, style, onClick }) {
  return <div className={cx('card', className)} style={style} onClick={onClick}>{children}</div>;
}

const TREND_ICON = { up: 'trending-up', down: 'trending-down' };
const TREND_TONE = { up: 'is-positive', down: 'is-negative', flat: 'is-neutral' };

function StatCard({ label, value, subvalue, trend, trendValue }) {
  const { Icon } = window;
  return (
    <div className="card stat">
      <span className="label">{label}</span>
      <span className="stat-v">{value}</span>
      {(subvalue || (trend && trendValue)) && (
        <div className="stat-sub">
          {subvalue && <span className="data">{subvalue}</span>}
          {trend && trendValue && (
            <span className={cx('trend', TREND_TONE[trend])}>
              {TREND_ICON[trend] && <Icon name={TREND_ICON[trend]} size={14} />}
              {trendValue}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

let fieldSeq = 0;
function useFieldId() { const r = React.useRef(null); if (!r.current) r.current = 'f' + (++fieldSeq); return r.current; }

function Input({ label, placeholder, value, onChange, type = 'text', error, hint, disabled = false, required = false }) {
  const id = useFieldId();
  return (
    <div className={cx('field', error && 'is-error')}>
      {label && <label htmlFor={id}>{label}{required && ' (required)'}</label>}
      <input id={id} className="input" type={type} value={value} onChange={onChange} placeholder={placeholder}
        disabled={disabled} required={required} aria-describedby={(error || hint) ? id + '-h' : undefined} />
      {(error || hint) && <div id={id + '-h'} className="help">{error || hint}</div>}
    </div>
  );
}

function Select({ label, value, onChange, options = [], placeholder = 'Select', error, hint, disabled = false, required = false }) {
  const { Icon } = window;
  const id = useFieldId();
  return (
    <div className={cx('field', error && 'is-error')}>
      {label && <label htmlFor={id}>{label}{required && ' (required)'}</label>}
      <div style={{ position: 'relative' }}>
        <select id={id} className="select" value={value} onChange={onChange} disabled={disabled} required={required}
          style={{ appearance: 'none', paddingRight: 40 }}>
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map(opt => { const v = typeof opt === 'string' ? opt : opt.value; const l = typeof opt === 'string' ? opt : opt.label; return <option key={v} value={v}>{l}</option>; })}
        </select>
        <Icon name="chevron-down" size={16} color="var(--ink-2)" style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
      </div>
      {(error || hint) && <div className="help">{error || hint}</div>}
    </div>
  );
}

// Expose under the DS namespace so portal screens work without the compiled bundle
window.HausFundDesignSystem_a048b8 = { Button, Badge, Tag, Avatar, Card, StatCard, Input, Select, initialsOf };
