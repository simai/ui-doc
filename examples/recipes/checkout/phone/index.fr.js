(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#phone-delivery').items = [
    {value: 'courier', label: 'Par transporteur', caption: 'Livraison sur le créneau de votre choix', price: '3,50 €', term: '2–3 jours'},
    {value: 'pickup', label: 'Point relais', caption: 'Plus de 2 000 points relais', price: '1,50 €', term: '1–2 jours'},
  ];
})();
