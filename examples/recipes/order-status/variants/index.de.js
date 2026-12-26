(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#cancelled-steps').items = [
    {label: 'Bestellung angenommen', text: '12. November, 10:14'},
    {label: 'Im Lager zusammengestellt', text: 'Storniert: Artikel nicht vorrätig', state: 'error'},
    {label: 'An den Versanddienstleister übergeben', state: 'skipped'},
    {label: 'Zugestellt', state: 'skipped'},
  ];
})();
