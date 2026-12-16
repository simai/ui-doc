(async () => {
  const delivery = [
    {value: 'courier', label: 'Corriere', caption: 'Scegli una comoda finestra di consegna', price: '3,50 €', term: '2–3 giorni'},
    {value: 'pickup', label: 'Punto di ritiro', caption: 'Oltre 2.000 sedi in Italia', price: '1,50 €', term: '1–2 giorni', badge: 'Miglior rapporto qualità/prezzo'},
    {value: 'post', label: 'Poste Italiane', caption: 'Ritira presso un ufficio postale vicino', price: '2,90 €', term: '5–9 giorni'},
  ];
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#state-blocked').items = delivery.map((item) => item.value === 'courier' ? {...item, disabled: true, caption: 'Non disponibile a questo indirizzo'} : item);
  document.querySelector('#state-invalid').items = [
    {value: 'card', label: 'Paga con carta online', caption: 'Visa, Mastercard'},
    {value: 'sbp', label: 'Bonifico istantaneo', caption: 'Utilizza la tua app bancaria'},
  ];
  document.querySelector('#state-many').items = delivery.concat([
    {value: 'express', label: 'Express', caption: 'Oggi alle 22:00, solo a Milano', price: '6,90 €', term: 'oggi'},
    {value: 'locker', label: 'Armadietto per pacchi', caption: 'Inserisci il tuo codice di raccolta', price: '1,20 €', term: '1–2 giorni'},
    {value: 'self', label: 'Ritiro in negozio', caption: 'Via Roma 12, Milano', price: 'Gratuito', term: 'domani'},
  ]);
})();
