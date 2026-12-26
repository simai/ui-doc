(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#cancelled-steps').items = [
    {label: 'Ordem recebida', text: '12 de novembro, 10:14'},
    {label: 'Embalado no armazém', text: 'Cancelado: fora de stock', state: 'error'},
    {label: 'Entregue ao serviço de entrega', state: 'skipped'},
    {label: 'Recebido', state: 'skipped'},
  ];
})();
