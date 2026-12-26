(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#cancelled-steps').items = [
    {label: 'Order received', text: 'November 12, 10:14'},
    {label: 'Packed at the warehouse', text: 'canceled: out of stock', state: 'error'},
    {label: 'Handed to the delivery service', state: 'skipped'},
    {label: 'Received', state: 'skipped'},
  ];
})();
