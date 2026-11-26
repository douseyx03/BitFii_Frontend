import { useState } from 'react';
import { api, errorText } from '../api.js';
import { fcfaToSats, fmt, MAX_INVOICE_SATS } from '../format.js';
import { BoutiqueTabs, Header, Icon, Logo, Amount } from '../components/ui.jsx';

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', 'del'];

export default function Encaisser({ go, onCreated }) {
  const [amount, setAmount] = useState('0');
  const [description, setDescription] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const fcfa = Number(amount);
  const sats = fcfaToSats(fcfa);
  const tooBig = sats > MAX_INVOICE_SATS;
  const valid = sats > 0 && !tooBig;

  const press = (key) => {
    setError('');
    if (key === 'del') return setAmount((a) => (a.length > 1 ? a.slice(0, -1) : '0'));
    setAmount((a) => (a.length >= 9 ? a : String(Number(a + key))));
  };

  async function submit(event) {
    event.preventDefault();
    if (!valid || busy) return;
    setBusy(true);
    setError('');
    try {
      onCreated(await api.createInvoice(fcfa, description.trim() || undefined));
    } catch (err) {
      setError(errorText(err));
      setBusy(false);
    }
  }

  return (
    <form className="screen" onSubmit={submit}>
      <Header title="Encaisser" onBack={() => go('accueil')} backLabel="Retour à l'accueil"><Logo /></Header>

      <div className="amount-entry">
        <label htmlFor="amount" className="muted small">Montant à encaisser</label>
        <input
          id="amount" inputMode="numeric" autoComplete="off" value={amount === '0' ? '' : amount}
          onChange={(e) => setAmount(String(Number(e.target.value.replace(/\D/g, '').slice(0, 9))))}
        />
        <Amount fcfa={fcfa} size="xl" color="blue" />
        <p className="chip"><Icon name="bolt" size={14} stroke={2.2} />≈ {fmt(sats)} sats</p>
        {tooBig && <p className="small" style={{ margin: 0, color: 'var(--red-ink)', fontWeight: 600 }}>Au-delà du plafond de {fmt(MAX_INVOICE_SATS)} sats</p>}
      </div>

      <div className="field">
        <label htmlFor="desc">Description</label>
        <input id="desc" type="text" maxLength={80} placeholder="Ex. Café" value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>

      <div className="keypad" role="group" aria-label="Clavier numérique">
        {KEYS.map((key) => (
          <button key={key} type="button" className="key" onClick={() => press(key)} aria-label={key === 'del' ? 'Effacer' : key}>
            {key === 'del' ? '⌫' : key}
          </button>
        ))}
      </div>

      {error && <p className="alert" role="alert">{error}</p>}

      <div className="pad" style={{ paddingTop: 14, paddingBottom: 16 }}>
        <button type="submit" className="btn" disabled={!valid || busy}>
          <Icon name="qr" size={20} />{busy ? 'Création…' : 'Générer le QR code'}
        </button>
      </div>

      <BoutiqueTabs current="encaisser" go={go} />
    </form>
  );
}
