const demo = document.querySelector('[data-notify-demo]');
const log = demo.querySelector('[data-notify-log]');
const messages = {
  success: {status: 'success', title: 'Änderungen gespeichert', key: 'demo:saved'},
  error: {status: 'error', title: 'Die Zahlung ist nicht abgewickelt worden', text: 'Überprüfen Sie die Karten.', action: {label: 'Wiederholen', onSelect: () => {}}},
};

// Jede Meldung löst vor der Anzeige ein Ereignis am Dokument aus. Eine Benachrichtigungszentrale
// könnte sie hier protokollieren.
document.addEventListener('sf-notification', (event) => {
  log.textContent = `Gespeichert: ${event.detail.title} (${event.detail.status}). In der Geschichte: ${SF.notifications.history().length + 1}.`;
});

demo.addEventListener('click', (event) => {
  const button = event.target.closest('[data-notify]');
  if (button) SF.notify(messages[button.dataset.notify]);
});
