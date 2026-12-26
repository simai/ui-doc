const demo = document.querySelector('[data-notify-demo]');
const log = demo.querySelector('[data-notify-log]');
const messages = {
  success: {status: 'success', title: 'Modifiche salvate', key: 'demo:saved'},
  error: {status: 'error', title: 'Pagamento non riuscito', text: 'Controlla i dati della carta.', action: {label: 'Riprova', onSelect: () => {}}},
};

// Prima di comparire, ogni messaggio emette un evento sul documento. Un centro notifiche può registrarlo qui.
document.addEventListener('sf-notification', (event) => {
  log.textContent = `Registrato: ${event.detail.title} (${event.detail.status}). Nella cronologia: ${SF.notifications.history().length + 1}.`;
});

demo.addEventListener('click', (event) => {
  const button = event.target.closest('[data-notify]');
  if (button) SF.notify(messages[button.dataset.notify]);
});
