(async () => {
  await customElements.whenDefined('sf-button');
  document.querySelector('#many-views').menu = [
    'Todos os produtos', 'Meus rascunhos', 'Fora de estoque', 'novembro descontos', 'Novos Chegadas', 'Preço acima R$ 2.000,00', 'Sem foto', 'Nenhuma descrição', 'Teapots e utensílios para chá',
  ].map((text, index) => ({id: 'v' + index, text}));
})();
