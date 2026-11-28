'use client';

import { useEffect, useState } from 'react';

export default function CookieConsent({ locale }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.localStorage.getItem('clever-botanicals-cookie-consent')) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const copy = {
    en: ['We use essential cookies and only enable optional analytics with your consent.', 'Accept', 'Reject'],
    fr: ['Nous utilisons les cookies essentiels et n’activons les mesures facultatives qu’après votre accord.', 'Accepter', 'Refuser'],
    de: ['Wir verwenden notwendige Cookies und aktivieren optionale Analysen nur mit Ihrer Zustimmung.', 'Akzeptieren', 'Ablehnen'],
    es: ['Usamos cookies esenciales y solo activamos analítica opcional con tu consentimiento.', 'Aceptar', 'Rechazar'],
    pt: ['Usamos cookies essenciais e só ativamos a análise opcional com o seu consentimento.', 'Aceitar', 'Recusar'],
    pl: ['Używamy niezbędnych plików cookie i opcjonalne analizy uruchamiamy tylko za zgodą.', 'Akceptuj', 'Odrzuć'],
  }[locale] || [];

  function choose(value) {
    window.localStorage.setItem('clever-botanicals-cookie-consent', value);
    setVisible(false);
  }

  return (
    <aside className="cookie-consent" role="dialog" aria-label={copy[0]}>
      <p>{copy[0]}</p>
      <div className="cookie-consent-actions">
        <button type="button" className="btn btn-light" onClick={() => choose('accepted')}>{copy[1]}</button>
        <button type="button" className="btn btn-outline" onClick={() => choose('rejected')}>{copy[2]}</button>
      </div>
    </aside>
  );
}
