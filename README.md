# Bitfii — frontend

Application React (Vite) de Bitfii : espace **boutique** (encaisser en FCFA, QR code, suivi du paiement, ventes) et espace **client** (portefeuille, payer une facture, reçu). Elle appelle l'API du backend Bitfii (voir `Backend/docs/API.md`).

## Lancer en local

Prérequis : le backend tourne (`npm run dev` dans `Backend/`, réseau Polar Bitfii démarré, voir `Backend/GUIDELINE.md`).

```bash
cp .env.example .env
npm install
npm run dev
```

Ouvrir http://localhost:5173. Le port 5173 est imposé : c'est l'origine autorisée par `CORS_ORIGIN` dans le `.env` du backend.

| Variable | Rôle |
| --- | --- |
| `VITE_API_URL` | adresse du backend (défaut `http://localhost:5003`) |
| `VITE_FCFA_PER_BTC` | même taux que `FCFA_PER_BTC` du backend ; sert à afficher l'équivalent en sats pendant la saisie |

## Parcours de démo

1. **Je suis boutiquier** → tapez un montant → *Générer le QR code*. L'écran interroge le backend toutes les 2 s.
2. Dans un autre onglet (ou un autre téléphone) : **Je suis client** → *Payer une facture* → collez la facture (bouton *Copier la facture* côté boutique) → *Payer*.
3. Le client voit son reçu ; l'écran boutique passe tout seul à **Payé**.

## Limites connues

- Pas de scan par caméra : la facture se colle.
- L'historique « Mes paiements » du client est gardé dans le navigateur (le backend n'a pas de route pour le lister).
- Une facture ne s'annule pas : elle expire après 3 h côté LND.

## Scripts

- `npm run dev` : serveur de développement
- `npm run build` : version de production dans `dist/`
- `npm run preview` : sert `dist/` en local
