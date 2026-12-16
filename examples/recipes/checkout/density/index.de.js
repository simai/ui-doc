(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelectorAll('[data-demo="density-choice"]').forEach((choice) => {
    choice.items = [
      {value: 'card', label: 'Online per Karte', caption: 'Visa oder Mastercard'},
      {value: 'sbp', label: 'Sofortüberweisung', caption: 'Über die Banking-App'},
      {value: 'cash', label: 'Bei Erhalt', caption: 'Bar oder per Karte beim Zusteller'},
    ];
  });
})();
