(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#phone-delivery').items = [
    {value: 'courier', label: 'Courier', caption: 'Choose a convenient delivery window', price: '350 RUB', term: '2–3 days'},
    {value: 'pickup', label: 'Pickup point', caption: 'Over 2,000 locations', price: '150 RUB', term: '1–2 days'},
  ];
})();
