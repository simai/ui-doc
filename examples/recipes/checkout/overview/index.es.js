(async () => {
  const deliveryCents = {courier: 350, pickup: 150, post: 290};
  const delivery = [
    {value: 'courier', label: 'Mensajería', caption: 'Elige la franja de entrega que prefieras', price: '3,50 €', term: '2–3 días'},
    {value: 'pickup', label: 'Punto de recogida', caption: 'Más de 2 000 puntos en todo el país', price: '1,50 €', term: '1–2 días', badge: 'Mejor precio'},
    {value: 'post', label: 'Correo postal', caption: 'Recoge el pedido en una oficina cercana', price: '2,90 €', term: '5–9 días'},
  ];
  const payment = [
    {value: 'card', label: 'Tarjeta en línea', caption: 'Tarjeta de débito, Visa, Mastercard'},
    {value: 'sbp', label: 'Transferencia inmediata', caption: 'Desde la aplicación del banco'},
    {value: 'cash', label: 'Contra reembolso', caption: 'En efectivo o con tarjeta al transportista'},
  ];
  const GOODS = 4720;
  const money = (value) => new Intl.NumberFormat('es-ES', {style: 'currency', currency: 'EUR'}).format(value / 100);
  // Los pasos ocultos se cargan al abrirlos. Espera solo a los componentes visibles.
  await Promise.all(['sf-steps', 'sf-input-choice', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const steps = $('#checkout-steps');
  const next = $('#next');
  const back = $('#back');
  const narrow = matchMedia('(width < 44rem)');
  let current = 1;
  let total = GOODS + deliveryCents.courier;

  $('#delivery').items = delivery;
  $('#payment').setAttribute('items', JSON.stringify(payment));

  const render = () => {
    document.querySelectorAll('[data-step]').forEach((section) => { section.hidden = Number(section.dataset.step) !== current; });
    steps.setAttribute('current', String(current));
    back.hidden = current === 0;
    const word = current === 3 ? 'Realizar pedido' : 'Siguiente';
    // En el móvil, el total pasa de la columna «Tu pedido» al botón principal.
    next.setAttribute('text', narrow.matches ? `${word} · ${money(total)}` : word);
    $('#summary').hidden = narrow.matches;
    if (current === 3) fillConfirm();
  };
  // El resumen se carga al mostrar su paso. Pasa los datos después de abrirlo.
  const fillConfirm = async () => {
    await customElements.whenDefined('sf-list-description');
    const method = delivery.find((item) => item.value === $('#delivery').value);
    const pay = payment.find((item) => item.value === $('#payment').value);
    const day = $('#delivery-day').value;
    const formattedDay = day && new Intl.DateTimeFormat('es-ES', {day: 'numeric', month: 'long', timeZone: 'UTC'}).format(new Date(day + 'T00:00:00Z'));
    const name = $('[name="name"]').value;
    const phone = $('[name="phone"]').value;
    $('#confirm-list').items = [
      {label: 'Entrega', value: [method?.label, formattedDay].filter(Boolean).join(', ') || 'Sin seleccionar'},
      {label: 'Dirección', value: $('[name="address"]').value || 'Sin indicar'},
      {label: 'Destinatario', value: [name, phone].filter(Boolean).join(', ') || 'Sin indicar'},
      {label: 'Pago', value: pay?.label || 'Sin seleccionar'},
    ];
  };

  $('#delivery').addEventListener('change', () => {
    const chosen = delivery.find((item) => item.value === $('#delivery').value);
    if (!chosen) return;
    total = GOODS + deliveryCents[chosen.value];
    $('#sum-delivery').textContent = chosen.price;
    $('#sum-total').textContent = money(total);
    render();
  });
  steps.addEventListener('sf-steps-change', (event) => {
    const index = event.detail?.current ?? event.detail?.index;
    if (index != null) { current = Number(index); render(); }
  });
  next.addEventListener('click', () => {
    if (current < 3) { current += 1; render(); return; }
    SF.notify({status: 'success', title: 'Pedido n.º 48 215 confirmado', text: 'Hemos enviado los detalles por correo.'});
  });
  back.addEventListener('click', () => { if (current > 0) { current -= 1; render(); } });
  narrow.addEventListener('change', render);
  render();
})();
