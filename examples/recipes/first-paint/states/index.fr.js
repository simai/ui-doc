(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#state-more').items = [
    {id: '1', icon: 'newspaper', text: 'Soldes d’automne : jusqu’à 30 %', supporting: 'Publié · 14 novembre'},
    {id: '2', icon: 'newspaper', text: 'Nouveaux thés oolong du Fujian', supporting: 'Brouillon · 13 novembre'},
  ];
})();
