export const fmt = (n) => Number(n || 0).toLocaleString('fr-FR');

// shortcut: taux recopié du backend (.env VITE_FCFA_PER_BTC), à remplacer par une route /rate si le taux devient dynamique.
const FCFA_PER_BTC = Number(import.meta.env.VITE_FCFA_PER_BTC) || 60000000;
export const fcfaToSats = (fcfa) => Math.round((fcfa * 100000000) / FCFA_PER_BTC);
export const satsToFcfa = (sats) => Math.round((sats * FCFA_PER_BTC) / 100000000);

export const MAX_INVOICE_SATS = 1000000;

export const time = (iso) =>
  iso ? new Date(iso).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '';

export const isToday = (iso) => Boolean(iso) && new Date(iso).toDateString() === new Date().toDateString();

// Le backend range le montant FCFA en fin de description ("Café · 600 FCFA") : on ne montre que le libellé.
export const label = (description) =>
  (description || '').replace(/(?:^| · )\d+(?:\.\d+)? FCFA$/, '') || 'Vente';

export function countdown(expiresAt, now) {
  const left = Math.max(0, Math.floor((Date.parse(expiresAt) - now) / 1000));
  const two = (n) => String(n).padStart(2, '0');
  const h = Math.floor(left / 3600);
  const ms = `${two(Math.floor((left % 3600) / 60))}:${two(left % 60)}`;
  return h ? `${h}:${ms}` : ms;
}
