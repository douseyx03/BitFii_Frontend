import { useEffect, useState } from 'react';
import { api, errorText } from '../api.js';
import { loadPayments } from '../payments.js';
import { fmt, satsToFcfa, time } from '../format.js';
import { Header, Icon, Logo } from '../components/ui.jsx';

export default function ClientAccueil({ go }) {
  const [balance, setBalance] = useState(null);
  const [error, setError] = useState('');
  const payments = loadPayments();

  useEffect(() => {
    api.balance('client')
      .then((b) => setBalance(b.offChainBalance.channel_balance))
      .catch((err) => setError(errorText(err)));
  }, []);

  return (
    <main className="screen">
      <Header title="Mon portefeuille" onBack={() => go('accueil')} backLabel="Changer d'espace"><Logo /></Header>

      <section className="card-blue" aria-label="Solde">
        <p className="label">Solde disponible</p>
        <p className="amount"><span className="num">{balance === null ? '…' : fmt(balance)}</span><span className="unit">sats</span></p>
        <p className="sub" style={{ marginBottom: 14 }}>≈ {fmt(satsToFcfa(balance || 0))} FCFA</p>
        <button type="button" className="btn white" onClick={() => go('payer')}>
          <Icon name="qr" size={20} />Payer une facture
        </button>
      </section>

      {error && <p className="alert" role="alert">{error}</p>}

      <div className="stats">
        <div className="stat"><span>Dépensé</span><span>{fmt(payments.reduce((sum, p) => sum + p.fcfa, 0))} FCFA</span></div>
        <div className="stat"><span>Paiements</span><span>{payments.length} réussi{payments.length > 1 ? 's' : ''}</span></div>
      </div>

      <h2 className="section-title">Mes paiements</h2>
      <ul className="list" aria-label="Mes paiements">
        {payments.length === 0 && <li className="empty">Aucun paiement pour l'instant.</li>}
        {payments.map((p) => (
          <li key={p.id} className="row">
            <span className="ico"><Icon name="out" size={18} /></span>
            <div className="main"><strong>{p.description}</strong><span>Boutique · {time(p.at)}</span></div>
            <div className="side"><strong>− {fmt(p.fcfa)} FCFA</strong><span className="pill paid">Envoyé</span></div>
          </li>
        ))}
      </ul>
    </main>
  );
}
