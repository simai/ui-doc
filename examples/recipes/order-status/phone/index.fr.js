(async () => {
  await Promise.all(['sf-steps', 'sf-list-timeline'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#phone-steps').items = [
    {label: 'La commande a été prise.', text: '12 novembre, 10:14'},
    {label: 'Fabriqué sur site.', text: '12 novembre, 15:40'},
    {label: 'Livré à la livraison.', text: 'En attente 15 novembre'},
    {label: 'Reçu.'},
  ];
  const anna = {name: 'Anna Kotova', hue: 'teal'};
  document.querySelector('#phone-history').items = [
    {id: 'h1', icon: 'local_shipping', actor: {name: 'Automatisation', system: true}, time: '2026-11-13T09:05:00+03:00', title: 'a remis la commande au transporteur', text: 'Numéro de suivi 1 234 567 890'},
    {id: 'h2', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'a changé l’état', change: {label: 'État', before: 'Reçu', after: 'emballés'}},
  ];
})();
