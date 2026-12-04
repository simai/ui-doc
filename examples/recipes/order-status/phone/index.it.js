(async () => {
  await Promise.all(['sf-steps', 'sf-list-timeline'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#phone-steps').items = [
    {label: 'Ordine ricevuto', text: '12 novembre, 10:14'},
    {label: 'Imballato al magazzino', text: '12 novembre 15:40'},
    {label: 'Consegna al servizio di consegna', text: 'previsto il 15 novembre'},
    {label: 'Ricevuto'},
  ];
  const anna = {name: 'Anna Conti', hue: 'teal'};
  document.querySelector('#phone-history').items = [
    {id: 'h1', icon: 'local_shipping', actor: {name: 'Automazione', system: true}, time: '2026-11-13T09:05:00+03:00', title: 'ha consegnato l’ordine a CDEK', text: 'Numero di inseguimento 1 234 567 890'},
    {id: 'h2', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'Cambiare lo stato', change: {label: 'Stato', before: 'Ricevuto', after: 'Confezionato'}},
  ];
})();
