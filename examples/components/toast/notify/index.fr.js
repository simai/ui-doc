const demo = document.querySelector('[data-notify-demo]');
const log = demo.querySelector('[data-notify-log]');
const messages = {
  success: {status: 'success', title: 'Modifications enregistrées', key: 'demo:saved'},
  error: {status: 'error', title: 'Échec du paiement', text: 'Vérifiez les informations de votre carte.', action: {label: 'Réessayer', onSelect: () => {}}},
};

// Chaque message est annoncé sur le document avant son affichage.
// Un centre de notifications pourrait l’enregistrer ici.
document.addEventListener('sf-notification', (event) => {
  log.textContent = `Enregistré : ${event.detail.title} (${event.detail.status}). Entrées dans l’historique : ${SF.notifications.history().length + 1}.`;
});

demo.addEventListener('click', (event) => {
  const button = event.target.closest('[data-notify]');
  if (button) SF.notify(messages[button.dataset.notify]);
});
