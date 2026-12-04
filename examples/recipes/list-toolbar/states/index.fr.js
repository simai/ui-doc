(async () => {
  await customElements.whenDefined('sf-button');
  document.querySelector('#many-views').menu = [
    'Tous les produits', 'Mes brouillons.', 'En rupture de stock', 'Rémunération de novembre', 'Les nouveaux', 'Plus cher 2 000 €', 'Pas de photo', 'Sans description', 'Chaudières et vaisselle',
  ].map((text, index) => ({id: 'v' + index, text}));
})();
