// Google Analytics 4 (fuera del HTML para permitir una CSP sin 'unsafe-inline')
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
window.gtag = gtag;
gtag('js', new Date());
gtag('config', 'G-1T5HNEK7TP');

// Registra cada clic en WhatsApp con la sección de origen (hero, contacto, menú...)
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href*="wa.me"]');
  if (!a) return;
  var section = a.closest('section');
  gtag('event', 'whatsapp_click', { seccion: section ? section.id : 'menu' });
});
