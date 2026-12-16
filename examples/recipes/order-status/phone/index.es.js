(async () => {
  await Promise.all(['sf-steps', 'sf-list-timeline'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#phone-steps').items = [
    {label: 'Pedido recibido', text: '12 de noviembre, 10:14'},
    {label: 'Preparado en el almacén', text: '12 de noviembre, 15:40'},
    {label: 'Entregado al transportista', text: 'entrega prevista el 15 de noviembre'},
    {label: 'Recibido'},
  ];
  const anna = {name: 'Ana Costa', hue: 'teal'};
  document.querySelector('#phone-history').items = [
    {id: 'h1', icon: 'local_shipping', actor: {name: 'Automatización', system: true}, time: '2026-11-13T09:05:00+03:00', title: 'entregó el pedido al transportista', text: 'Seguimiento 1 234 567 890'},
    {id: 'h2', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'cambió el estado', change: {label: 'Estado', before: 'Recibido', after: 'Preparado'}},
  ];
})();
