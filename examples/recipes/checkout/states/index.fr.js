(async () => {
  const delivery = [
    {value: 'courier', label: 'Par transporteur', caption: 'Livraison sur le créneau de votre choix', price: '3,50 €', term: '2–3 jours'},
    {value: 'pickup', label: 'Point relais', caption: 'Plus de 2 000 points relais dans le pays', price: '1,50 €', term: '1–2 jours', badge: 'Économique'},
    {value: 'post', label: 'La Poste', caption: 'Dans un bureau de poste près de chez vous', price: '2,90 €', term: '5–9 jours'},
  ];
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#state-blocked').items = delivery.map((item) => item.value === 'courier' ? {...item, disabled: true, caption: 'Adresse non desservie'} : item);
  document.querySelector('#state-invalid').items = [
    {value: 'card', label: 'Carte en ligne', caption: 'Carte Bancaire, Visa, Mastercard'},
    {value: 'sbp', label: 'Virement instantané', caption: 'Via l’application bancaire'},
  ];
  document.querySelector('#state-many').items = delivery.concat([
    {value: 'express', label: 'Express', caption: 'Aujourd’hui avant 22:00, Paris uniquement', price: '6,90 €', term: 'aujourd’hui'},
    {value: 'locker', label: 'Consigne automatique', caption: 'Retrait par code', price: '1,20 €', term: '1–2 jours'},
    {value: 'self', label: 'Retrait en boutique', caption: 'Paris, rue du Temple, 12', price: 'gratuite', term: 'demain'},
  ]);
})();
