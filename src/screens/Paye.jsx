import { fmt, label, time } from '../format.js';
import { Amount, Success } from '../components/ui.jsx';

export default function Paye({ go, invoice }) {
  return (
    <main className="screen center">
      <Success />
      <div className="center-text">
        <h1 className="green">Payé</h1>
        <Amount fcfa={invoice.fcfa} />
        <p className="muted">{fmt(invoice.received)} sats reçus</p>
      </div>

      <dl className="details details-card">
        <div><dt>Description</dt><dd>{label(invoice.description)}</dd></div>
        <div><dt>Reçu à</dt><dd>{time(invoice.confirmed_at)}</dd></div>
        <div><dt>Référence</dt><dd className="mono">{invoice.id.slice(0, 6)}…{invoice.id.slice(-4)}</dd></div>
      </dl>

      <div className="bottom" style={{ padding: 0 }}>
        <button type="button" className="btn" onClick={() => go('encaisser')}>Nouvel encaissement</button>
        <button type="button" className="btn ghost" onClick={() => go('ventes')}>Voir les ventes</button>
      </div>
    </main>
  );
}
