(async () => {
  await customElements.whenDefined('sf-button');
  document.querySelector('#many-views').menu = [
    'Tutti i prodotti', 'Le mie bozze', 'Non disponibile', 'Sconti di novembre', 'Nuovi arrivi', 'Prezzo sopra 2.000,00 €', 'Nessuna foto', 'Nessuna descrizione', 'Teiere e teiere',
  ].map((text, index) => ({id: 'v' + index, text}));
})();
