const demo = document.querySelector('[data-notify-demo]');
const log = demo.querySelector('[data-notify-log]');
const messages = {
  success: {status: 'success', title: 'Alterações salvas', key: 'demo:saved'},
  error: {status: 'error', title: 'Pagamento recusado', text: 'Verifique os dados do cartão.', action: {label: 'Tentar novamente', onSelect: () => {}}},
};

// Antes de aparecer, a notificação dispara um evento no documento.
// Uma central de notificações poderia registrá-la nesse momento.
document.addEventListener('sf-notification', (event) => {
  log.textContent = `Registro: ${event.detail.title} (${event.detail.status}). Total no histórico: ${SF.notifications.history().length + 1}.`;
});

demo.addEventListener('click', (event) => {
  const button = event.target.closest('[data-notify]');
  if (button) SF.notify(messages[button.dataset.notify]);
});
