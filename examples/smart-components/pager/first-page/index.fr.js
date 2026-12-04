// Les cartes pointent vers la documentation. Le gestionnaire annule la navigation
// pour conserver la démonstration à l’écran, comme le ferait un routeur.
document.querySelectorAll('sf-pager').forEach((pager) => {
  if (pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.addEventListener('sf-pager-navigate', (event) => event.preventDefault());
});
