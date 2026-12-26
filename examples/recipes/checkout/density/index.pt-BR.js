(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelectorAll('[data-demo="density-choice"]').forEach((choice) => {
    choice.items = [
      {value: 'card', label: 'Pagar online com cartão', caption: 'Elo, Visa, Mastercard'},
      {value: 'sbp', label: 'Sistema de Pagamentos Mais Rápido', caption: 'Use seu aplicativo bancário'},
      {value: 'cash', label: 'Pagar na entrega', caption: 'Pagar o correio por dinheiro ou cartão'},
    ];
  });
})();
