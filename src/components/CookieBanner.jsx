import { useEffect, useState } from 'react';
import './CookieBanner.css';

const CONSENT_KEY = 'cookie-consent';
export const OPEN_COOKIE_SETTINGS = 'open-cookie-settings';

function readChoice() {
  try { return localStorage.getItem(CONSENT_KEY); } catch { return null; }
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(() => readChoice() === null);

  // Marca el <html> mientras el aviso está visible (el botón flotante de WhatsApp se corre hacia arriba)
  useEffect(() => {
    document.documentElement.classList.toggle('has-cookie-banner', visible);
  }, [visible]);

  useEffect(() => {
    const open = () => setVisible(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, open);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, open);
  }, []);

  const choose = (granted) => {
    if (typeof window.setAnalyticsConsent === 'function') {
      window.setAnalyticsConsent(granted);
    } else {
      try { localStorage.setItem(CONSENT_KEY, granted ? 'granted' : 'denied'); } catch { /* sin almacenamiento */ }
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-banner" role="region" aria-label="Aviso de cookies">
      <p className="cookie-banner__text">
        Uso cookies de Google Analytics solo para saber cuántas personas visitan la página
        y desde dónde llegan. Nada de publicidad.{' '}
        <a href="/privacidad.html">Política de privacidad</a>
      </p>
      <div className="cookie-banner__actions">
        <button type="button" className="cookie-banner__btn" onClick={() => choose(false)}>
          Rechazar
        </button>
        <button type="button" className="cookie-banner__btn cookie-banner__btn--primary" onClick={() => choose(true)}>
          Aceptar
        </button>
      </div>
    </div>
  );
}
