(async () => {
  const L = ['Order received', 'Packed at the warehouse', 'Handed to the delivery service', 'Received'];
  const states = {
    packed: {current: 1, items: [{label: L[0], text: 'November 12, 10:14'}, {label: L[1], text: 'today by 18:00'}, {label: L[2], text: 'expected November 15'}, {label: L[3]}]},
    shipping: {current: 2, items: [{label: L[0], text: 'November 12, 10:14'}, {label: L[1], text: 'November 12, 15:40'}, {label: L[2], text: 'November 13, 09:05 · expected November 15'}, {label: L[3]}]},
    late: {current: 2, notice: ['warning', 'Delivery delayed until November 17', 'The carrier’s warehouse is full. The courier will call the day before delivery.'],
      items: [{label: L[0], text: 'November 12, 10:14'}, {label: L[1], text: 'November 12, 15:40'}, {label: L[2], text: 'expected November 17', state: 'error'}, {label: L[3]}]},
    cancelled: {current: 1, notice: ['error', 'Order canceled November 12', 'The clay teapot is out of stock. Your card will be refunded within 3 days.'],
      items: [{label: L[0], text: 'November 12, 10:14'}, {label: L[1], text: 'canceled: out of stock', state: 'error'}, {label: L[2], state: 'skipped'}, {label: L[3], state: 'skipped'}]},
    done: {current: 4, items: [{label: L[0], text: 'November 12, 10:14'}, {label: L[1], text: 'November 12, 15:40'}, {label: L[2], text: 'November 13, 09:05'}, {label: L[3], text: 'November 15, 14:20'}]},
  };
  const anna = {name: 'Anna Kotova', hue: 'teal'};
  const robot = {name: 'Automation', system: true};
  const history = [
    {id: 'h1', icon: 'local_shipping', actor: robot, time: '2026-11-13T09:05:00+03:00', title: 'handed the order to CDEK', text: 'Tracking number 1 234 567 890'},
    {id: 'h2', icon: 'chat_bubble', kind: 'comment', actor: anna, time: '2026-11-12T16:02:00+03:00', title: 'added a comment', text: 'Customer requests delivery after 18:00.'},
    {id: 'h3', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'changed the status', change: {label: 'Status', before: 'Received', after: 'Packed'}},
    {id: 'h4', icon: 'edit', actor: anna, time: '2026-11-12T12:10:00+03:00', title: 'changed the address', change: {label: 'Address', before: 'Pokrovka Street, 10', after: 'Pokrovka Street, 12, apt. 4'}},
    {id: 'h5', icon: 'shopping_cart', actor: robot, time: '2026-11-12T10:14:00+03:00', title: 'accepted the order', text: '5,070 RUB, card payment'},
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
