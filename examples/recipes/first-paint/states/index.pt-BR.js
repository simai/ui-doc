(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#state-more').items = [
    {id: '1', icon: 'newspaper', text: 'Venda: até 30% de desconto', supporting: 'Publicado · 14 de novembro'},
    {id: '2', icon: 'newspaper', text: 'Novos oolongs de Fujian', supporting: 'Projeto · 13 de novembro'},
  ];
})();
