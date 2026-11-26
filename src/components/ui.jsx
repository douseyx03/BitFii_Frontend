import { fmt } from '../format.js';

const paths = {
  back: <path d="M15 6l-6 6 6 6" />,
  bolt: <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z" />,
  list: <path d="M4 6h16M4 12h16M4 18h10" />,
  shop: <><path d="M3 9l1.5-5h15L21 9" /><path d="M4 9v11h16V9" /><path d="M3 9h18" /><path d="M9 20v-6h6v6" /></>,
  phone: <><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M13 7l-3 5h4l-3 5" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  copy: <><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></>,
  out: <path d="M7 17L17 7M9 7h8v8" />,
  qr: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3" /></>,
  refresh: <><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 4v7h-7" /></>,
};

export function Icon({ name, size = 22, stroke = 2 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export function Header({ title, onBack, backLabel = 'Retour', children }) {
  return (
    <header className="header">
      {onBack && (
        <button type="button" className="icon-btn" onClick={onBack} aria-label={backLabel}>
          <Icon name="back" />
        </button>
      )}
      <h1>{title}</h1>
      {children}
    </header>
  );
}

export const Logo = ({ className = 'logo-sm' }) => <img src="/bitfii-logo.webp" alt="Bitfii" className={className} />;

export function Amount({ fcfa, size = '', color = '' }) {
  return (
    <p className={`amount ${size} ${color}`}>
      <span className="num">{fmt(fcfa)}</span>
      <span className="unit">FCFA</span>
    </p>
  );
}

const STATUS = { paid: 'Payée', pending: 'En attente', expired: 'Expirée' };
export const Pill = ({ status, large }) => <span className={`pill ${status} ${large ? 'lg' : ''}`}>{STATUS[status]}</span>;

export function Success() {
  return (
    <div className="success" aria-hidden="true">
      <span><svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">{paths.check}</svg></span>
    </div>
  );
}

export function BoutiqueTabs({ current, go }) {
  return (
    <nav className="tabbar" aria-label="Navigation boutique">
      <button type="button" className="tab" aria-current={current === 'encaisser' ? 'page' : undefined} onClick={() => go('encaisser')}>
        <Icon name="bolt" size={24} />Encaisser
      </button>
      <button type="button" className="tab" aria-current={current === 'ventes' ? 'page' : undefined} onClick={() => go('ventes')}>
        <Icon name="list" size={24} />Ventes
      </button>
    </nav>
  );
}
