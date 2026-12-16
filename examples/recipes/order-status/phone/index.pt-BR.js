(async () => {
  await Promise.all(['sf-steps', 'sf-list-timeline'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#phone-steps').items = [
    {label: 'Ordem recebida', text: '12 de novembro, 10:14'},
    {label: 'Embalado no armazém', text: '12 de novembro, 15:40'},
    {label: 'Entregue ao serviço de entrega', text: 'Esperado 15 de novembro'},
    {label: 'Recebido'},
  ];
  const anna = {name: 'Ana Costa', hue: 'teal'};
  document.querySelector('#phone-history').items = [
    {id: 'h1', icon: 'local_shipping', actor: {name: 'Automação', system: true}, time: '2026-11-13T09:05:00+03:00', title: 'A ordem entregue ao CDEK', text: 'Número de seguimento 1 234 567 890'},
    {id: 'h2', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'Mudou o status', change: {label: 'Status', before: 'Recebido', after: 'Embalado'}},
  ];
})();
