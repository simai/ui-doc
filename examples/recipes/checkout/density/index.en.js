(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelectorAll('[data-demo="density-choice"]').forEach((choice) => {
    choice.items = [
      {value: 'card', label: 'Pay by card online', caption: 'Mir, Visa, Mastercard'},
      {value: 'sbp', label: 'Faster Payments System', caption: 'Use your banking app'},
      {value: 'cash', label: 'Pay on delivery', caption: 'Pay the courier by cash or card'},
    ];
  });
})();
