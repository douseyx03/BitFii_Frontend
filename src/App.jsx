import { useState } from 'react';
import Accueil from './screens/Accueil.jsx';
import Encaisser from './screens/Encaisser.jsx';
import Facture from './screens/Facture.jsx';
import Paye from './screens/Paye.jsx';
import Ventes from './screens/Ventes.jsx';
import ClientAccueil from './screens/ClientAccueil.jsx';
import Payer from './screens/Payer.jsx';
import Recu from './screens/Recu.jsx';

// Navigation par état : 8 écrans, comme la maquette
export default function App() {
  const [screen, setScreen] = useState('accueil');
  const [invoice, setInvoice] = useState(null); // facture boutique en cours
  const [receipt, setReceipt] = useState(null); // dernier paiement client

  const go = (next) => {
    setScreen(next);
    window.scrollTo(0, 0);
  };

  const screens = {
    accueil: <Accueil go={go} />,
    encaisser: <Encaisser go={go} onCreated={(inv) => { setInvoice(inv); go('facture'); }} />,
    facture: <Facture go={go} invoice={invoice} onPaid={(inv) => { setInvoice(inv); go('paye'); }} />,
    paye: <Paye go={go} invoice={invoice} />,
    ventes: <Ventes go={go} />,
    client: <ClientAccueil go={go} />,
    payer: <Payer go={go} onPaid={(r) => { setReceipt(r); go('recu'); }} />,
    recu: <Recu go={go} receipt={receipt} />,
  };

  return <div className="app">{screens[screen]}</div>;
}
