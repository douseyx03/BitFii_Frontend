// shortcut: le backend n'expose pas l'historique des paiements du client, on le garde dans ce navigateur.
// À remplacer par une route GET /api/nodes/client/payments si l'historique doit suivre le client d'un appareil à l'autre.
const KEY = 'bitfii.payments';

export function loadPayments() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}

export function savePayment(payment) {
  try {
    localStorage.setItem(KEY, JSON.stringify([payment, ...loadPayments()].slice(0, 50)));
  } catch {
    // stockage indisponible (navigation privée) : l'historique ne sera pas gardé
  }
}
