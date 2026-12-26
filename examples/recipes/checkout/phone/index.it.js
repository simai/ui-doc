(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#phone-delivery').items = [
    {value: 'courier', label: 'Corriere', caption: 'Scegli una comoda finestra di consegna', price: '3,50 €', term: '2–3 giorni'},
    {value: 'pickup', label: 'Punto di ritiro', caption: 'Oltre 2.000 località', price: '1,50 €', term: '1–2 giorni'},
  ];
})();
