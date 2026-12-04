(async () => {
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#phone-delivery').items = [
    {value: 'courier', label: 'Mensajería', caption: 'Elige la franja de entrega que prefieras', price: '3,50 €', term: '2–3 días'},
    {value: 'pickup', label: 'Punto de recogida', caption: 'Más de 2 000 puntos', price: '1,50 €', term: '1–2 días'},
  ];
})();
