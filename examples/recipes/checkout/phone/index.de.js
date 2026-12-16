(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#phone-delivery').items = [
    {value: 'courier', label: 'Kurier', caption: 'Wir liefern in Ihrem gewünschten Zeitfenster', price: '3,50 €', term: '2–3 Tage'},
    {value: 'pickup', label: 'Abholstation', caption: 'Mehr als 2.000 Abholstationen', price: '1,50 €', term: '1–2 Tage'},
  ];
})();
