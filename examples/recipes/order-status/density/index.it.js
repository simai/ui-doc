(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelectorAll('[data-demo="density-steps"]').forEach((steps) => {
    steps.items = [
      {label: 'Ordine ricevuto', text: '12 novembre, 10:14'},
      {label: 'Imballato al magazzino', text: '12 novembre 15:40'},
      {label: 'Consegna al servizio di consegna', text: 'previsto il 15 novembre'},
      {label: 'Ricevuto'},
    ];
  });
})();
