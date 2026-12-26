(async () => {
  await Promise.all(['sf-steps', 'sf-list-timeline'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#phone-steps').items = [
    {label: 'Bestellung angenommen', text: '12. November, 10:14'},
    {label: 'Im Lager zusammengestellt', text: '12. November, 15:40'},
    {label: 'An den Versanddienstleister übergeben', text: 'voraussichtlich am 15. November'},
    {label: 'Zugestellt'},
  ];
  const anna = {name: 'Anna Körner', hue: 'teal'};
  document.querySelector('#phone-history').items = [
    {id: 'h1', icon: 'local_shipping', actor: {name: 'Automatischer Dienst', system: true}, time: '2026-11-13T09:05:00+03:00', title: 'hat die Bestellung an den Versanddienstleister übergeben', text: 'Sendungsnummer 1 234 567 890'},
    {id: 'h2', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'hat den Status geändert', change: {label: 'Status', before: 'Angenommen', after: 'Zusammengestellt'}},
  ];
})();
