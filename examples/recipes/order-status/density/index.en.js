(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelectorAll('[data-demo="density-steps"]').forEach((steps) => {
    steps.items = [
      {label: 'Order received', text: 'November 12, 10:14'},
      {label: 'Packed at the warehouse', text: 'November 12, 15:40'},
      {label: 'Handed to the delivery service', text: 'expected November 15'},
      {label: 'Received'},
    ];
  });
})();
