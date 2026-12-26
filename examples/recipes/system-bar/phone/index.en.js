(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const admin = document.querySelector('#phone-admin');
  const site = document.querySelector('#phone-site');
  admin.items = [
    {id: 'disk', level: 'error', text: 'The disk is 98% full. Sites will soon be unable to save files or database changes.', source: 'Server', action: {label: 'Free up space', href: '#disk'}},
    {id: 'licence', level: 'warning', text: 'Your SIMAI Pro license expires November 30.', action: {label: 'Renew', href: '#licence'}, acknowledge: {label: 'Mark as read'}},
  ];
  site.items = [{id: 'site', level: 'info', text: 'The site will be updated from 02:00 to 03:00 Moscow time. Orders will resume after 03:00.'}];
  [admin, site].forEach((bar) => bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault()));
})();
