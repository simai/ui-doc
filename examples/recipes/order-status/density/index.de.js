(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelectorAll('[data-demo="density-steps"]').forEach((steps) => {
    steps.items = [
      {label: 'Bestellung angenommen', text: '12. November, 10:14'},
      {label: 'Im Lager zusammengestellt', text: '12. November, 15:40'},
      {label: 'An den Versanddienstleister übergeben', text: 'voraussichtlich am 15. November'},
      {label: 'Zugestellt'},
    ];
  });
})();
