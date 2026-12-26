(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#state-more').items = [
    {id: '1', icon: 'newspaper', text: 'Rebajas de otoño: descuentos de hasta el 30 %', supporting: 'Publicado · 14 de noviembre'},
    {id: '2', icon: 'newspaper', text: 'Nuevos tés oolong de Fujian', supporting: 'Borrador · 13 de noviembre'},
  ];
})();
