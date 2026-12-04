(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelectorAll('[data-demo="density-steps"]').forEach((steps) => {
    steps.items = [
      {label: 'Ordem recebida', text: '12 de novembro, 10:14'},
      {label: 'Embalado no armazém', text: '12 de novembro, 15:40'},
      {label: 'Entregue ao serviço de entrega', text: 'Esperado 15 de novembro'},
      {label: 'Recebido'},
    ];
  });
})();
