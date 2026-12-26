(async () => {
  const delivery = [
    {value: 'courier', label: 'Courier', caption: 'Choose a convenient delivery window', price: '350 RUB', term: '2–3 days'},
    {value: 'pickup', label: 'Pickup point', caption: 'Over 2,000 locations nationwide', price: '150 RUB', term: '1–2 days', badge: 'Best value'},
    {value: 'post', label: 'Russian Post', caption: 'Collect at a nearby post office', price: '290 RUB', term: '5–9 days'},
  ];
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#state-blocked').items = delivery.map((item) => item.value === 'courier' ? {...item, disabled: true, caption: 'Unavailable at this address'} : item);
  document.querySelector('#state-invalid').items = [
    {value: 'card', label: 'Pay by card online', caption: 'Mir, Visa, Mastercard'},
    {value: 'sbp', label: 'Faster Payments System', caption: 'Use your banking app'},
  ];
  document.querySelector('#state-many').items = delivery.concat([
    {value: 'express', label: 'Express', caption: 'Today by 22:00, Moscow only', price: '690 RUB', term: 'today'},
    {value: 'locker', label: 'Parcel locker', caption: 'Enter your collection code', price: '120 RUB', term: '1–2 days'},
    {value: 'self', label: 'Collect from the shop', caption: 'Pokrovka Street, Moscow, 12', price: 'free', term: 'tomorrow'},
  ]);
})();
