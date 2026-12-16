(async () => {
  const messages = {
    disk: {id: 'disk', level: 'error', text: 'The disk is 98% full. Sites will soon be unable to save files or database changes.', source: 'Server', time: '2026-11-14T08:58:00+03:00', action: {label: 'Free up space', href: '#disk'}},
    down: {id: 'down', level: 'error', text: 'shop.example.com hasn’t responded for 12 minutes.', source: 'Site: shop.example.com', time: '2026-11-14T08:48:00+03:00', action: {label: 'Open site', href: '#site'}},
    licence: {id: 'licence', level: 'warning', text: 'Your SIMAI Pro license expires November 30. Updates will stop after that date.', source: 'License', time: '2026-11-14T07:00:00+03:00', action: {label: 'Renew', href: '#licence'}, acknowledge: {label: 'Mark as read'}},
    trial: {id: 'trial', level: 'info', text: 'Your trial ends in 9 days.', source: 'Plan', time: '2026-11-14T06:00:00+03:00', action: {label: 'Choose a plan', href: '#tariff'}, acknowledge: {label: 'Mark as read'}},
  };
  const sets = {
    one: [messages.licence],
    many: [messages.licence, messages.disk, messages.down, messages.trial],
    error: [messages.disk],
    none: [],
  };
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#bar-main');
  const seen = new Set();
  let current = 'many';
  const show = () => { bar.items = sets[current].filter((item) => !seen.has(item.id)); };
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => { seen.add(event.detail?.id); show(); });
  document.querySelector('#bar-state').addEventListener('sf-button-group-change', (event) => {
    current = event.detail?.value ?? current;
    seen.clear();
    show();
  });
  show();
})();
