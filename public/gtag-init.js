// Google Analytics 4 con Consent Mode v2.
// Por defecto no se guardan cookies de analítica: solo se activan si el visitante
// acepta en el aviso de cookies. La elección se guarda en localStorage ("cookie-consent").
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
window.gtag = gtag;

var CONSENT_KEY = 'cookie-consent';
var savedChoice = null;
try { savedChoice = localStorage.getItem(CONSENT_KEY); } catch { /* almacenamiento bloqueado */ }

gtag('consent', 'default', {
  analytics_storage: savedChoice === 'granted' ? 'granted' : 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
});

gtag('js', new Date());
gtag('config', 'G-1T5HNEK7TP');

// La usa el aviso de cookies (React) para guardar y aplicar la elección.
window.setAnalyticsConsent = function (granted) {
  var value = granted ? 'granted' : 'denied';
  try { localStorage.setItem(CONSENT_KEY, value); } catch { /* sin almacenamiento */ }
  gtag('consent', 'update', { analytics_storage: value });
  if (!granted) {
    // Borra las cookies de Analytics que hubieran quedado de una aceptación anterior
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') === 0) {
        var expira = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
        document.cookie = expira;
        document.cookie = expira + '; domain=' + location.hostname;
        document.cookie = expira + '; domain=.' + location.hostname;
      }
    });
  }
};

// Registra cada clic en WhatsApp con la sección de origen (hero, contacto, menú...)
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
  if (!a) return;
  var section = a.closest('section');
  var origen = a.getAttribute('data-seccion') || (section ? section.id : 'menu');
  gtag('event', 'whatsapp_click', { seccion: origen });
});
