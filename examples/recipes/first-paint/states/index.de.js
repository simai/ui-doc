(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#state-more').items = [
    {id: '1', icon: 'newspaper', text: 'Herbstangebote: bis zu 30 % Rabatt', supporting: 'Veröffentlicht · 14. November'},
    {id: '2', icon: 'newspaper', text: 'Neue Oolongs aus Fujian', supporting: 'Entwurf · 13. November'},
  ];
})();
