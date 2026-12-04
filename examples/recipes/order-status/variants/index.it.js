(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#cancelled-steps').items = [
    {label: 'Ordine ricevuto', text: '12 novembre, 10:14'},
    {label: 'Imballato al magazzino', text: 'Cancellato: esaurito', state: 'error'},
    {label: 'Consegna al servizio di consegna', state: 'skipped'},
    {label: 'Ricevuto', state: 'skipped'},
  ];
})();
