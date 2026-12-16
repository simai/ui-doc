(async () => {
  const L = ['Ordine ricevuto', 'Imballato al magazzino', 'Consegna al servizio di consegna', 'Ricevuto'];
  const states = {
    packed: {current: 1, items: [{label: L[0], text: '12 novembre, 10:14'}, {label: L[1], text: 'Oggi alle 18:00'}, {label: L[2], text: 'previsto il 15 novembre'}, {label: L[3]}]},
    shipping: {current: 2, items: [{label: L[0], text: '12 novembre, 10:14'}, {label: L[1], text: '12 novembre 15:40'}, {label: L[2], text: '13 novembre 09:05 · previsto il 15 novembre'}, {label: L[3]}]},
    late: {current: 2, notice: ['warning', 'Consegna posticipata fino al 17 novembre', 'Il magazzino del corriere è pieno. Il corriere chiamerà il giorno prima della consegna.'],
      items: [{label: L[0], text: '12 novembre, 10:14'}, {label: L[1], text: '12 novembre 15:40'}, {label: L[2], text: 'previsto il 17 novembre', state: 'error'}, {label: L[3]}]},
    cancelled: {current: 1, notice: ['error', 'Ordine annullato il 12 novembre', 'La teiera in argilla è esaurita. La tua carta sarà rimborsata entro 3 giorni.'],
      items: [{label: L[0], text: '12 novembre, 10:14'}, {label: L[1], text: 'Cancellato: esaurito', state: 'error'}, {label: L[2], state: 'skipped'}, {label: L[3], state: 'skipped'}]},
    done: {current: 4, items: [{label: L[0], text: '12 novembre, 10:14'}, {label: L[1], text: '12 novembre 15:40'}, {label: L[2], text: '13 novembre 09:05'}, {label: L[3], text: '15 novembre, 14:20'}]},
  };
  const anna = {name: 'Anna Conti', hue: 'teal'};
  const robot = {name: 'Automazione', system: true};
  const history = [
    {id: 'h1', icon: 'local_shipping', actor: robot, time: '2026-11-13T09:05:00+03:00', title: 'ha consegnato l’ordine a CDEK', text: 'Numero di inseguimento 1 234 567 890'},
    {id: 'h2', icon: 'chat_bubble', kind: 'comment', actor: anna, time: '2026-11-12T16:02:00+03:00', title: 'ha aggiunto un commento', text: 'Il cliente richiede la consegna dopo le 18:00.'},
    {id: 'h3', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'Cambiare lo stato', change: {label: 'Stato', before: 'Ricevuto', after: 'Confezionato'}},
    {id: 'h4', icon: 'edit', actor: anna, time: '2026-11-12T12:10:00+03:00', title: 'Cambia l’indirizzo', change: {label: 'Indirizzo', before: 'Via Roma 10', after: 'Via Roma 12, int. 4'}},
    {id: 'h5', icon: 'shopping_cart', actor: robot, time: '2026-11-12T10:14:00+03:00', title: 'accettato l’ordine', text: '5.070,00 €, pagamento con carta'},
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
