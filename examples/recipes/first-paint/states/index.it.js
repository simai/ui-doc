(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#state-more').items = [
    {id: '1', icon: 'newspaper', text: 'Vendita in autunno: risparmia fino al 30%', supporting: 'Pubblicato · 14 novembre'},
    {id: '2', icon: 'newspaper', text: 'Nuovi Oolong dal Fujian', supporting: 'Progetto · 13 novembre'},
  ];
})();
