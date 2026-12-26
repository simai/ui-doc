(async () => {
  const delivery = [
    {value: 'courier', label: 'Mensajería', caption: 'Elige la franja de entrega que prefieras', price: '3,50 €', term: '2–3 días'},
    {value: 'pickup', label: 'Punto de recogida', caption: 'Más de 2 000 puntos en todo el país', price: '1,50 €', term: '1–2 días', badge: 'Mejor precio'},
    {value: 'post', label: 'Correo postal', caption: 'Recoge el pedido en una oficina cercana', price: '2,90 €', term: '5–9 días'},
  ];
  await customElements.whenDefined('sf-input-choice');
  document.querySelector('#state-blocked').items = delivery.map((item) => item.value === 'courier' ? {...item, disabled: true, caption: 'No entregamos en esta dirección'} : item);
  document.querySelector('#state-invalid').items = [
    {value: 'card', label: 'Tarjeta en línea', caption: 'Tarjeta de débito, Visa, Mastercard'},
    {value: 'sbp', label: 'Transferencia inmediata', caption: 'Desde la aplicación del banco'},
  ];
  document.querySelector('#state-many').items = delivery.concat([
    {value: 'express', label: 'Urgente', caption: 'Hoy antes de las 22:00, solo en Madrid', price: '6,90 €', term: 'hoy'},
    {value: 'locker', label: 'Taquilla de recogida', caption: 'Recogida con código', price: '1,20 €', term: '1–2 días'},
    {value: 'self', label: 'Recogida en la tienda', caption: 'Madrid, calle del Prado, 12', price: 'gratis', term: 'mañana'},
  ]);
})();
