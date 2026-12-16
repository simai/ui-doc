(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelectorAll('[data-demo="density-choice"]').forEach((choice) => {
    choice.items = [
      {value: 'card', label: 'Tarjeta en línea', caption: 'Tarjeta de débito, Visa, Mastercard'},
      {value: 'sbp', label: 'Transferencia inmediata', caption: 'Desde la aplicación del banco'},
      {value: 'cash', label: 'Contra reembolso', caption: 'En efectivo o con tarjeta al transportista'},
    ];
  });
})();
