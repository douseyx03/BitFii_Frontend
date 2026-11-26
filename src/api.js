// Client de l'API Bitfii (voir Backend/docs/API.md)
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5003';

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

async function request(path, body) {
  let res;
  try {
    res = await fetch(`${BASE}/api/nodes${path}`, body && {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError(0, 'network');
  }
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(res.status, json.error || 'error');
  return json;
}

export const api = {
  health: () => fetch(`${BASE}/health`).then((res) => res.json()),
  balance: (node) => request(`/${node}/balance`),
  createInvoice: (fcfa, description) => request('/boutique/invoice', { fcfa, description }),
  invoice: (id) => request(`/boutique/invoices/${id}`),
  invoices: () => request('/boutique/invoices?limit=100'),
  decode: (paymentRequest) => request('/client/decode', { request: paymentRequest }),
  pay: (paymentRequest) => request('/client/pay', { request: paymentRequest }),
};

// Messages de l'API (en anglais) -> texte affiché à l'utilisateur
export function errorText(error) {
  if (!(error instanceof ApiError)) return 'Une erreur inattendue est survenue.';
  if (error.status === 0) return 'Serveur Bitfii injoignable. Vérifiez que le backend est lancé.';
  if (/FailedToConnect/.test(error.message)) return 'Nœud Lightning injoignable : démarrez le réseau Polar.';
  if (error.status === 409) return 'Cette facture est déjà payée.';
  if (/BOLT11|request/.test(error.message)) return 'Facture invalide : vérifiez le texte collé.';
  if (/limit/.test(error.message)) return 'Montant au-delà du plafond autorisé.';
  if (error.status === 400) return 'Montant ou données invalides.';
  if (error.status === 404) return 'Facture introuvable.';
  if (error.status === 503) return "Le réseau Lightning refuse l'opération : nœud arrêté (Polar) ou liquidité insuffisante.";
  return `Erreur du serveur (${error.status}).`;
}
