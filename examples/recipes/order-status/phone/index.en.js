(async () => {
  await Promise.all(['sf-steps', 'sf-list-timeline'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#phone-steps').items = [
    {label: 'Order received', text: 'November 12, 10:14'},
    {label: 'Packed at the warehouse', text: 'November 12, 15:40'},
    {label: 'Handed to the delivery service', text: 'expected November 15'},
    {label: 'Received'},
  ];
  const anna = {name: 'Anna Kotova', hue: 'teal'};
  document.querySelector('#phone-history').items = [
    {id: 'h1', icon: 'local_shipping', actor: {name: 'Automation', system: true}, time: '2026-11-13T09:05:00+03:00', title: 'handed the order to CDEK', text: 'Tracking number 1 234 567 890'},
    {id: 'h2', icon: 'swap_horiz', actor: anna, time: '2026-11-12T15:40:00+03:00', title: 'changed the status', change: {label: 'Status', before: 'Received', after: 'Packed'}},
  ];
})();
