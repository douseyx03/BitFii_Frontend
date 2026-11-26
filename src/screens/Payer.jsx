import { useEffect, useState } from 'react';
import { api, errorText } from '../api.js';
import { savePayment } from '../payments.js';
import { countdown, fmt, label, satsToFcfa } from '../format.js';
import { Amount, Header, Icon } from '../components/ui.jsx';

export default function Payer({ go, onPaid }) {
  const [text, setText] = useState('');
  const [details, setDetails] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [balance, setBalance] = useState(null);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    api.balance('client').then((b) => setBalance(b.offChainBalance.channel_balance)).catch(() => {});
    const tick = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(tick);
  }, []);

  // Décodage dès qu'une facture est collée
  useEffect(() => {
    const request = text.trim().replace(/^lightning:/i, '');
    setDetails(null);
    setError('');
    if (!request) return undefined;
    const timer = setTimeout(async () => {
      try {
        setDetails({ request, ...(await api.decode(request)) });
      } catch (err) {
        setError(errorText(err));
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [text]);

  const expired = details && Date.parse(details.expires_at) <= now;
  const fcfa = details ? details.fcfa ?? satsToFcfa(details.tokens) : 0;
  const tooPoor = details && balance !== null && details.tokens > balance;

  async function pay() {
    setBusy(true);
    setError('');
    try {
      const { payment_info: info } = await api.pay(details.request);
      const payment = { id: info.id, description: label(details.description), fcfa, sats: info.tokens, fee: info.fee, secret: info.secret, at: info.confirmed_at };
      savePayment(payment);
      onPaid(payment);
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  }

  return (
    <main className="screen">
      <Header title="Payer" onBack={() => go('client')} backLabel="Retour au portefeuille">
        {balance !== null && <span className="badge">{fmt(balance)} sats</span>}
      </Header>

      <div className="field" style={{ paddingTop: 16 }}>
        <label htmlFor="invoice">Collez la facture du boutiquier</label>
        <textarea id="invoice" rows={4} placeholder="lnbcrt…" value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} />
        {details && <p className="ok-line"><Icon name="check" size={16} stroke={2.4} />Facture reconnue</p>}
      </div>

      {details && (
        <section className="card" aria-label="Détails de la facture" style={{ marginTop: 4 }}>
          <div className="center-text" style={{ gap: 2 }}>
            <Amount fcfa={fcfa} />
            <p className="muted small">{fmt(details.tokens)} sats</p>
          </div>
          <dl className="details">
            <div><dt>Payé à</dt><dd className="mono">{details.destination.slice(0, 8)}…{details.destination.slice(-6)}</dd></div>
            <div><dt>Description</dt><dd>{label(details.description)}</dd></div>
            <div><dt>{expired ? 'Statut' : 'Expire dans'}</dt><dd>{expired ? 'Expirée' : countdown(details.expires_at, now)}</dd></div>
          </dl>
        </section>
      )}

      {error && <p className="alert" role="alert">{error}</p>}
      {tooPoor && <p className="alert" role="alert">Solde insuffisant pour payer cette facture.</p>}

      <div className="bottom">
        <button type="button" className="btn" onClick={pay} disabled={!details || expired || tooPoor || busy}>
          <Icon name="bolt" size={20} stroke={2.2} />
          {busy ? 'Paiement en cours…' : expired ? 'Facture expirée' : `Payer ${fmt(fcfa)} FCFA`}
        </button>
      </div>
    </main>
  );
}
