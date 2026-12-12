import './Footer.css';
import { CONTACT } from '../config';
import { OPEN_COOKIE_SETTINGS } from './CookieBanner';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src="/logo-96.webp" alt="" width="36" height="36" loading="lazy" className="footer__logo" />
          <div>
            <span className="footer__name">ChacinPC</span>
            <span className="footer__tagline">Reparación PC · Desarrollo Web · {CONTACT.location}</span>
          </div>
        </div>
        <div className="footer__meta">
          <nav className="footer__links" aria-label="Legal">
            <a href="/privacidad.html">Privacidad</a>
            <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}>
              Cookies
            </button>
          </nav>
          <span className="footer__copy">© {year} ChacinPC — José Chacín</span>
        </div>
      </div>
    </footer>
  );
}
