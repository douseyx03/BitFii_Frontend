import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { Icon, Logo } from '../components/ui.jsx';

export default function Accueil({ go }) {
  const [online, setOnline] = useState(null);

  useEffect(() => {
    api.health()
      .then((h) => setOnline(h.nodes.length > 0 && h.nodes.every((n) => n.reachable)))
      .catch(() => setOnline(false));
  }, []);

  return (
    <main className="screen" style={{ padding: '56px 24px 32px', gap: 32 }}>
      <div className="center-text" style={{ paddingTop: 24 }}>
        <Logo className="logo-lg" />
        <p className="muted" style={{ fontSize: 17, lineHeight: 1.45, maxWidth: 280 }}>
          Encaissez et payez en Lightning, montants en FCFA.
        </p>
      </div>

      <nav aria-label="Choisir son espace" style={{ display: 'flex', flexDirection: 'column', gap: 16, flex: 1, justifyContent: 'center' }}>
        <button type="button" className="choice primary" onClick={() => go('encaisser')}>
          <span className="ico"><Icon name="shop" size={26} stroke={1.8} /></span>
          <span className="grow"><strong>Je suis boutiquier</strong><small>Encaisser un paiement</small></span>
        </button>
        <button type="button" className="choice" onClick={() => go('client')}>
          <span className="ico" style={{ color: 'var(--blue)' }}><Icon name="phone" size={26} stroke={1.8} /></span>
          <span className="grow"><strong>Je suis client</strong><small>Payer une facture</small></span>
        </button>
      </nav>

      <p className="status-line" role="status">
        {online === null ? 'Connexion au réseau…' : (
          <>
            <span className={`dot ${online ? '' : 'off'}`} aria-hidden="true" />
            {online ? 'Réseau Lightning connecté · regtest' : 'Réseau Lightning injoignable'}
          </>
        )}
      </p>
    </main>
  );
}
