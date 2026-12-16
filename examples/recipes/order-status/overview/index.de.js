(async () => {
  const L = ['Bestellung angenommen', 'Im Lager zusammengestellt', 'An den Versanddienstleister übergeben', 'Zugestellt'];
  const states = {
    packed: {current: 1, items: [{label: L[0], text: '12. November, 10:14'}, {label: L[1], text: 'heute bis 18 Uhr'}, {label: L[2], text: 'voraussichtlich am 15. November'}, {label: L[3]}]},
    shipping: {current: 2, items: [{label: L[0], text: '12. November, 10:14'}, {label: L[1], text: '12. November, 15:40'}, {label: L[2], text: '13. November, 09:05 · voraussichtlich am 15. November'}, {label: L[3]}]},
    late: {current: 2, notice: ['warning', 'Lieferung verzögert sich bis zum 17. November', 'Das Lager des Versanddienstleisters ist ausgelastet. Der Kurier ruft am Vortag an.'],
      items: [{label: L[0], text: '12. November, 10:14'}, {label: L[1], text: '12. November, 15:40'}, {label: L[2], text: 'voraussichtlich am 17. November', state: 'error'}, {label: L[3]}]},
    cancelled: {current: 1, notice: ['error', 'Bestellung am 12. November storniert', 'Die Ton-Teekanne war nicht auf Lager. Die Erstattung erfolgt innerhalb von 3 Tagen auf die verwendete Karte.'],
      items: [{label: L[0], text: '12. November, 10:14'}, {label: L[1], text: 'Storniert: Artikel nicht vorrätig', state: 'error'}, {label: L[2], state: 'skipped'}, {label: L[3], state: 'skipped'}]},
    done: {current: 4, items: [{label: L[0], text: '12. November, 10:14'}, {label: L[1], text: '12. November, 15:40'}, {label: L[2], text: '13. November, 09:05'}, {label: L[3], text: '15. November, 14:20'}]},
  };
  const anna = {name: 'Anna Körner', hue: 'teal'};
  const robot = {name: 'Automatischer Dienst', system: true};
  const history = [
    {id: 'h1', icon: 'local_shipping', actor: robot, time: '2026-11-13T09:05:00+03:00', title: 'hat die Bestellung an den Versanddienstleister übergeben', text: 'Sendungsnummer 1 234 567 890'},
    {id: 'h2', icon: 'chat_bubble', kind: 'comment', actor: anna, time: '2026-11-12T16:02:00+03:00', title: 'hat einen Kommentar hinterlassen', text: 'Der Kunde bittet um Lieferung nach 18 Uhr.'},
    {id: 'h3', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'hat den Status geändert', change: {label: 'Status', before: 'Angenommen', after: 'Zusammengestellt'}},
    {id: 'h4', icon: 'edit', actor: anna, time: '2026-11-12T12:10:00+03:00', title: 'hat die Adresse geändert', change: {label: 'Adresse', before: 'Lindenstraße 10', after: 'Lindenstraße 12, Wohnung 4'}},
    {id: 'h5', icon: 'shopping_cart', actor: robot, time: '2026-11-12T10:14:00+03:00', title: 'hat die Bestellung angenommen', text: '50,70 € per Karte bezahlt'},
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
