// Botón "Cambiar mi elección" de la política de privacidad.
// Borra la elección guardada y vuelve al inicio, donde reaparece el aviso de cookies.
(function () {
  var btn = document.getElementById('reabrir');
  var estado = document.getElementById('estado');
  var actual = null;
  try { actual = localStorage.getItem('cookie-consent'); } catch { /* sin almacenamiento */ }
  if (estado) {
    estado.textContent = actual === 'granted' ? 'Ahora: aceptadas.'
      : actual === 'denied' ? 'Ahora: rechazadas.'
      : 'Todavía no has elegido.';
  }
  if (btn) {
    btn.addEventListener('click', function () {
      try { localStorage.removeItem('cookie-consent'); } catch { /* sin almacenamiento */ }
      window.location.href = '/';
    });
  }
})();
