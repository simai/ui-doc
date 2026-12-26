// La tuile forme un seul bouton. Son activation émet sf-tile-metric-open avec l’identifiant de l’élément et la page affiche les détails.

const initialize = async () => {
  await customElements.whenDefined('sf-tile-metric');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf-tile-metric-open', (event) => {
    docara.example.log('sf-tile-metric-open', event.detail);
  });
};

initialize();
