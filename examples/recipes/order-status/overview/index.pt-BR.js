(async () => {
  const L = ['Ordem recebida', 'Embalado no armazém', 'Entregue ao serviço de entrega', 'Recebido'];
  const states = {
    packed: {current: 1, items: [{label: L[0], text: '12 de novembro, 10:14'}, {label: L[1], text: 'Hoje às 18:00'}, {label: L[2], text: 'Esperado 15 de novembro'}, {label: L[3]}]},
    shipping: {current: 2, items: [{label: L[0], text: '12 de novembro, 10:14'}, {label: L[1], text: '12 de novembro, 15:40'}, {label: L[2], text: '13 de novembro, 09:05 · Esperado 15 de novembro'}, {label: L[3]}]},
    late: {current: 2, notice: ['warning', 'Entrega atrasada até 17 de novembro', 'O armazém da transportadora está cheio. A transportadora ligará no dia anterior à entrega.'],
      items: [{label: L[0], text: '12 de novembro, 10:14'}, {label: L[1], text: '12 de novembro, 15:40'}, {label: L[2], text: '17 de novembro esperado 17', state: 'error'}, {label: L[3]}]},
    cancelled: {current: 1, notice: ['error', 'Pedido cancelado 12 de novembro', 'O bule de cerâmica está fora de estoque. Seu cartão será reembolsado dentro de 3 dias.'],
      items: [{label: L[0], text: '12 de novembro, 10:14'}, {label: L[1], text: 'Cancelado: fora de stock', state: 'error'}, {label: L[2], state: 'skipped'}, {label: L[3], state: 'skipped'}]},
    done: {current: 4, items: [{label: L[0], text: '12 de novembro, 10:14'}, {label: L[1], text: '12 de novembro, 15:40'}, {label: L[2], text: '13 de novembro, 09:05'}, {label: L[3], text: '15 de novembro, 14:20'}]},
  };
  const anna = {name: 'Ana Costa', hue: 'teal'};
  const robot = {name: 'Automação', system: true};
  const history = [
    {id: 'h1', icon: 'local_shipping', actor: robot, time: '2026-11-13T09:05:00+03:00', title: 'A ordem entregue ao CDEK', text: 'Número de seguimento 1 234 567 890'},
    {id: 'h2', icon: 'chat_bubble', kind: 'comment', actor: anna, time: '2026-11-12T16:02:00+03:00', title: 'um comentário adicionado', text: 'O cliente solicita a entrega após as 18:00.'},
    {id: 'h3', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'Mudou o status', change: {label: 'Status', before: 'Recebido', after: 'Embalado'}},
    {id: 'h4', icon: 'edit', actor: anna, time: '2026-11-12T12:10:00+03:00', title: 'Mudou o endereço', change: {label: 'Endereço', before: 'Rua Pokrovka, 10', after: 'Rua Pokrovka, 12, apt. 4'}},
    {id: 'h5', icon: 'shopping_cart', actor: robot, time: '2026-11-12T10:14:00+03:00', title: 'aceitou a ordem', text: 'R$ 5.070,00, pagamento com cartão'},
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
