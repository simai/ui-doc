(async () => {
  const L = ['Pedido recibido', 'Preparado en el almacén', 'Entregado al transportista', 'Recibido'];
  const states = {
    packed: {current: 1, items: [{label: L[0], text: '12 de noviembre, 10:14'}, {label: L[1], text: 'hoy antes de las 18:00'}, {label: L[2], text: 'entrega prevista el 15 de noviembre'}, {label: L[3]}]},
    shipping: {current: 2, items: [{label: L[0], text: '12 de noviembre, 10:14'}, {label: L[1], text: '12 de noviembre, 15:40'}, {label: L[2], text: '13 de noviembre, 09:05 · entrega prevista el 15 de noviembre'}, {label: L[3]}]},
    late: {current: 2, notice: ['warning', 'La entrega se retrasa hasta el 17 de noviembre', 'El almacén del transportista está lleno. El repartidor llamará la víspera.'],
      items: [{label: L[0], text: '12 de noviembre, 10:14'}, {label: L[1], text: '12 de noviembre, 15:40'}, {label: L[2], text: 'entrega prevista el 17 de noviembre', state: 'error'}, {label: L[3]}]},
    cancelled: {current: 1, notice: ['error', 'Pedido cancelado el 12 de noviembre', 'La tetera de barro se ha agotado. Recibirás el reembolso en tu tarjeta en 3 días.'],
      items: [{label: L[0], text: '12 de noviembre, 10:14'}, {label: L[1], text: 'cancelado: producto agotado', state: 'error'}, {label: L[2], state: 'skipped'}, {label: L[3], state: 'skipped'}]},
    done: {current: 4, items: [{label: L[0], text: '12 de noviembre, 10:14'}, {label: L[1], text: '12 de noviembre, 15:40'}, {label: L[2], text: '13 de noviembre, 09:05'}, {label: L[3], text: '15 de noviembre, 14:20'}]},
  };
  const anna = {name: 'Ana Costa', hue: 'teal'};
  const robot = {name: 'Automatización', system: true};
  const history = [
    {id: 'h1', icon: 'local_shipping', actor: robot, time: '2026-11-13T09:05:00+03:00', title: 'entregó el pedido al transportista', text: 'Seguimiento 1 234 567 890'},
    {id: 'h2', icon: 'chat_bubble', kind: 'comment', actor: anna, time: '2026-11-12T16:02:00+03:00', title: 'dejó un comentario', text: 'El cliente solicita la entrega después de las 18:00.'},
    {id: 'h3', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'cambió el estado', change: {label: 'Estado', before: 'Recibido', after: 'Preparado'}},
    {id: 'h4', icon: 'edit', actor: anna, time: '2026-11-12T12:10:00+03:00', title: 'cambió la dirección', change: {label: 'Dirección', before: 'Mayor, 10', after: 'Mayor, 12, piso 4'}},
    {id: 'h5', icon: 'shopping_cart', actor: robot, time: '2026-11-12T10:14:00+03:00', title: 'aceptó el pedido', text: '50,70 €, pago con tarjeta'},
  ];
  await Promise.all(['sf-steps', 'sf-list-timeline', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const steps = document.querySelector('#order-steps');
  const notice = document.querySelector('#order-notice');
  const show = (name) => {
    const state = states[name];
    steps.items = state.items;
    steps.setAttribute('current', String(state.current));
    notice.replaceChildren();
    if (!state.notice) return;
    const alert = document.createElement('sf-alert');
    alert.setAttribute('status', state.notice[0]);
    alert.setAttribute('heading', state.notice[1]);
    alert.setAttribute('supporting-text', state.notice[2]);
    notice.append(alert);
  };
  document.querySelector('#order-history').items = history;
  document.querySelector('#order-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'shipping'));
  show('shipping');
})();
