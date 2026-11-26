import { fmt } from '../format.js';
import { Amount, Success } from '../components/ui.jsx';

export default function Recu({ go, receipt }) {
  const at = new Date(receipt.at).toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });

  return (
    <main className="screen center">
      <Success />
      <div className="center-text">
        <h1>Paiement envoyé</h1>
        <Amount fcfa={receipt.fcfa} />
        <p className="muted">{fmt(receipt.sats)} sats · frais {fmt(receipt.fee)} sat</p>
      </div>

      <dl className="details details-card">
        <div><dt>Description</dt><dd>{receipt.description}</dd></div>
        <div><dt>Date</dt><dd>{at}</dd></div>
        <div style={{ flexDirection: 'column', gap: 6 }}>
          <dt>Preuve de paiement (preimage)</dt>
          <dd className="mono" style={{ textAlign: 'left', fontSize: 12, fontWeight: 400, color: 'var(--ink-2)' }}>{receipt.secret}</dd>
        </div>
      </dl>

      <div className="bottom" style={{ padding: 0 }}>
        <button type="button" className="btn" onClick={() => go('client')}>Terminé</button>
      </div>
    </main>
  );
}
