import { useEffect, useState } from 'react';
import { api, errorText } from '../api.js';
import { fmt, isToday, label, satsToFcfa, time } from '../format.js';
import { BoutiqueTabs, Header, Icon, Logo, Pill } from '../components/ui.jsx';

const FILTERS = [['all', 'Toutes'], ['paid', 'Payées'], ['pending', 'En attente'], ['expired', 'Expirées']];

export default function Ventes({ go }) {
  const [balance, setBalance] = useState(null);
  const [invoices, setInvoices] = useState(null);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');

  async function load() {
    setError('');
    try {
      const [bal, list] = await Promise.all([api.balance('boutique'), api.invoices()]);
      setBalance(bal.offChainBalance.channel_balance);
      setInvoices([...list.invoices].sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at)));
    } catch (err) {
      setError(errorText(err));
    }
  }

  useEffect(() => { load(); }, []);

  const todayFcfa = (invoices || [])
    .filter((i) => i.status === 'paid' && isToday(i.confirmed_at))
    .reduce((sum, i) => sum + (i.fcfa ?? satsToFcfa(i.received)), 0);
  const shown = (invoices || []).filter((i) => filter === 'all' || i.status === filter);

  return (
    <main className="screen">
      <Header title="Ventes" onBack={() => go('accueil')} backLabel="Retour à l'accueil">
        <button type="button" className="icon-btn" onClick={load} aria-label="Actualiser"><Icon name="refresh" /></button>
        <Logo />
      </Header>

      <section className="card-blue" aria-label="Solde">
        <p className="label">Solde Lightning</p>
        <p className="amount"><span className="num">{balance === null ? '…' : fmt(balance)}</span><span className="unit">sats</span></p>
        <p className="sub">≈ {fmt(satsToFcfa(balance || 0))} FCFA · Aujourd'hui : {fmt(todayFcfa)} FCFA encaissés</p>
      </section>

      <div className="filters" role="group" aria-label="Filtrer par statut">
        {FILTERS.map(([id, text]) => (
          <button key={id} type="button" className="filter" aria-pressed={filter === id} onClick={() => setFilter(id)}>{text}</button>
        ))}
      </div>

      {error && <p className="alert" role="alert">{error}</p>}

      <ul className="list" aria-label="Liste des ventes">
        {invoices && shown.length === 0 && <li className="empty">Aucune vente pour ce filtre.</li>}
        {shown.map((inv) => (
          <li key={inv.id} className="row">
            <div className="main">
              <strong>{label(inv.description)}</strong>
              <span>{time(inv.created_at)} · {fmt(inv.tokens)} sats</span>
            </div>
            <div className="side">
              <strong>{inv.fcfa === null ? `${fmt(inv.tokens)} sats` : `${fmt(inv.fcfa)} FCFA`}</strong>
              <Pill status={inv.status} />
            </div>
          </li>
        ))}
      </ul>

      <BoutiqueTabs current="ventes" go={go} />
    </main>
  );
}
