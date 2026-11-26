import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { api } from '../api.js';
import { countdown, fmt, label } from '../format.js';
import { Amount, Header, Icon, Pill } from '../components/ui.jsx';

const POLL_MS = 2000;

export default function Facture({ go, invoice, onPaid }) {
  const [status, setStatus] = useState(invoice.status);
  const [expiresAt, setExpiresAt] = useState(invoice.expires_at);
  const [now, setNow] = useState(Date.now());
  const [copied, setCopied] = useState(false);

  // Suivi du paiement : le statut vient du backend (pending -> paid / expired)
  useEffect(() => {
    if (status !== 'pending') return undefined;
    const timer = setInterval(async () => {
      try {
        const latest = await api.invoice(invoice.id);
        setExpiresAt(latest.expires_at);
        setStatus(latest.status);
        if (latest.status === 'paid') onPaid({ ...invoice, ...latest });
      } catch {
        // réseau coupé : on réessaie au prochain tour
      }
    }, POLL_MS);
    return () => clearInterval(timer);
  }, [status, invoice, onPaid]);

  useEffect(() => {
    const tick = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(tick);
  }, []);

  async function copy() {
    await navigator.clipboard.writeText(invoice.request);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const expired = status === 'expired';

  return (
    <main className="screen">
      <Header title="Faites scanner" onBack={() => go('encaisser')} backLabel="Retour à la saisie" />

      <section className="card qr" style={{ marginTop: 8 }}>
        <Pill status={status} large />
        <div className={`qr-box ${expired ? 'faded' : ''}`}>
          <QRCodeSVG value={invoice.request.toUpperCase()} size={216} level="M" fgColor="#0F1A3A" title="QR code de la facture Lightning" />
        </div>
        <div className="center-text" style={{ gap: 2 }}>
          <Amount fcfa={invoice.fcfa} color="blue" />
          <p className="muted small">{fmt(invoice.sats)} sats · {label(invoice.description)}</p>
        </div>
        <button type="button" className="btn soft" onClick={copy} disabled={expired}>
          <Icon name={copied ? 'check' : 'copy'} size={18} />{copied ? 'Facture copiée' : 'Copier la facture'}
        </button>
      </section>

      {!expired && expiresAt && (
        <p className="status-line" style={{ marginTop: 16 }} role="timer">Expire dans {countdown(expiresAt, now)}</p>
      )}

      <div className="bottom">
        {expired ? (
          <button type="button" className="btn" onClick={() => go('encaisser')}>Créer une nouvelle facture</button>
        ) : (
          <button type="button" className="btn ghost" onClick={() => go('encaisser')}>Retour à la saisie</button>
        )}
      </div>
    </main>
  );
}
