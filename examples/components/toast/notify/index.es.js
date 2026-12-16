const demo = document.querySelector('[data-notify-demo]');
const log = demo.querySelector('[data-notify-log]');
const messages = {
  success: {status: 'success', title: 'Cambios guardados', key: 'demo:saved'},
  error: {status: 'error', title: 'No se ha podido efectuar el pago', text: 'Comprueba los datos de la tarjeta.', action: {label: 'Reintentar', onSelect: () => {}}},
};

// El documento recibe un evento por cada mensaje antes de mostrarlo. Un centro de
// notificaciones podría registrarlo aquí.
document.addEventListener('sf-notification', (event) => {
  log.textContent = `Registrado: ${event.detail.title} (${event.detail.status}). Entradas en el historial: ${SF.notifications.history().length + 1}.`;
});

demo.addEventListener('click', (event) => {
  const button = event.target.closest('[data-notify]');
  if (button) SF.notify(messages[button.dataset.notify]);
});
