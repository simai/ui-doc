(async () => {
  const disk = {id: 'disk', level: 'error', text: 'The disk is 98% full. Sites will soon be unable to save files or database changes.', source: 'Server', action: {label: 'Free up space', href: '#disk'}};
  const licence = {id: 'licence', level: 'warning', text: 'Your SIMAI Pro license expires November 30.', source: 'License', action: {label: 'Renew', href: '#licence'}, acknowledge: {label: 'Mark as read'}};
  const trial = {id: 'trial', level: 'info', text: 'Your trial ends in 9 days.', source: 'Plan', acknowledge: {label: 'Mark as read'}};
  const site = {id: 'site', level: 'info', text: 'The site will be updated from 02:00 to 03:00 Moscow time. Orders will resume after 03:00.'};
  await customElements.whenDefined('sf-alert-bar');
  const put = (id, items) => {
    const bar = document.querySelector(id);
    bar.items = items;
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  };
  put('#st-error', [disk]);
  put('#st-warning', [licence]);
  put('#st-many', [disk, licence, trial]);
  put('#st-site', [site]);
})();
