// Chaque pression sélectionne la valeur suivante et l’événement change la signale. Le bouton de vitesse affiche la valeur à côté de l’icône. Le bouton de tri change d’icône à chaque valeur.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('change', (event) => {
    if (event.target.localName !== 'sf-button') return;
    docara.example.log('change', {previous: event.detail.previous, value: event.detail.value});
  });
};

initialize();
