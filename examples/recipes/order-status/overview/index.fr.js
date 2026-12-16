(async () => {
  const L = ['La commande a été prise.', 'Fabriqué sur site.', 'Livré à la livraison.', 'Reçu.'];
  const states = {
    packed: {current: 1, items: [{label: L[0], text: '12 novembre, 10:14'}, {label: L[1], text: 'Aujourd’hui 18:00'}, {label: L[2], text: 'En attente 15 novembre'}, {label: L[3]}]},
    shipping: {current: 2, items: [{label: L[0], text: '12 novembre, 10:14'}, {label: L[1], text: '12 novembre, 15:40'}, {label: L[2], text: '13 novembre, 09:05 · En attente 15 novembre'}, {label: L[3]}]},
    late: {current: 2, notice: ['warning', 'Livraison reportée au 17 novembre', 'L’entrepôt du transporteur est surchargé. Le coursier appellera la veille..'],
      items: [{label: L[0], text: '12 novembre, 10:14'}, {label: L[1], text: '12 novembre, 15:40'}, {label: L[2], text: 'En attente 17 novembre', state: 'error'}, {label: L[3]}]},
    cancelled: {current: 1, notice: ['error', 'La commande a été annulée. 12 novembre', 'Le produit « bouilloire en terre » n’a pas été trouvé sur le stock. Les fonds seront remboursés sur la carte dans 3 jours.'],
      items: [{label: L[0], text: '12 novembre, 10:14'}, {label: L[1], text: 'Annulé : aucun article disponible.', state: 'error'}, {label: L[2], state: 'skipped'}, {label: L[3], state: 'skipped'}]},
    done: {current: 4, items: [{label: L[0], text: '12 novembre, 10:14'}, {label: L[1], text: '12 novembre, 15:40'}, {label: L[2], text: '13 novembre, 09:05'}, {label: L[3], text: '15 novembre, 14:20'}]},
  };
  const anna = {name: 'Anna Kotova', hue: 'teal'};
  const robot = {name: 'Automatisation', system: true};
  const history = [
    {id: 'h1', icon: 'local_shipping', actor: robot, time: '2026-11-13T09:05:00+03:00', title: 'a remis la commande au transporteur', text: 'Numéro de suivi 1 234 567 890'},
    {id: 'h2', icon: 'chat_bubble', kind: 'comment', actor: anna, time: '2026-11-12T16:02:00+03:00', title: 'ajouté un commentaire', text: 'Demande de livraison après 18:00.'},
    {id: 'h3', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'a changé l’état', change: {label: 'État', before: 'Reçu', after: 'emballés'}},
    {id: 'h4', icon: 'edit', actor: anna, time: '2026-11-12T12:10:00+03:00', title: 'a changé l’adresse', change: {label: 'Adresse', before: 'Rue Pokrovka, 10', after: 'Rue Pokrovka, 12, appartement. 4'}},
    {id: 'h5', icon: 'shopping_cart', actor: robot, time: '2026-11-12T10:14:00+03:00', title: 'a accepté la commande', text: '5 070 €, Carte'},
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
