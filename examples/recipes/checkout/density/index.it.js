(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelectorAll('[data-demo="density-choice"]').forEach((choice) => {
    choice.items = [
      {value: 'card', label: 'Paga con carta online', caption: 'Visa, Mastercard'},
      {value: 'sbp', label: 'Bonifico istantaneo', caption: 'Utilizza la tua app bancaria'},
      {value: 'cash', label: 'Pagare alla consegna', caption: 'Paga il corriere in contanti o con carta'},
    ];
  });
})();
