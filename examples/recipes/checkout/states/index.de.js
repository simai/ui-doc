(async () => {
  const delivery = [
    {value: 'courier', label: 'Kurier', caption: 'Wir liefern in Ihrem gewünschten Zeitfenster', price: '3,50 €', term: '2–3 Tage'},
    {value: 'pickup', label: 'Abholstation', caption: 'Mehr als 2.000 Abholstationen im Land', price: '1,50 €', term: '1–2 Tage', badge: 'Günstig'},
    {value: 'post', label: 'Postversand', caption: 'An eine Filiale in Ihrer Nähe', price: '2,90 €', term: '5–9 Tage'},
  ];
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#state-blocked').items = delivery.map((item) => item.value === 'courier' ? {...item, disabled: true, caption: 'Keine Lieferung an diese Adresse'} : item);
  document.querySelector('#state-invalid').items = [
    {value: 'card', label: 'Online per Karte', caption: 'Visa oder Mastercard'},
    {value: 'sbp', label: 'Sofortüberweisung', caption: 'Über die Banking-App'},
  ];
  document.querySelector('#state-many').items = delivery.concat([
    {value: 'express', label: 'Express', caption: 'Heute bis 22:00 Uhr, nur Berlin', price: '6,90 €', term: 'heute'},
    {value: 'locker', label: 'Paketstation', caption: 'Abholung mit Code', price: '1,20 €', term: '1–2 Tage'},
    {value: 'self', label: 'Abholung im Laden', caption: 'Musterstraße 12, Berlin', price: 'kostenlos', term: 'morgen'},
  ]);
})();
