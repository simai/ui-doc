(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelectorAll('[data-demo="density-choice"]').forEach((choice) => {
    choice.items = [
      {value: 'card', label: 'Carte en ligne', caption: 'Carte Bancaire, Visa, Mastercard'},
      {value: 'sbp', label: 'Virement instantané', caption: 'Via l’application bancaire'},
      {value: 'cash', label: 'À la livraison', caption: 'En espèces ou par carte auprès du livreur'},
    ];
  });
})();
