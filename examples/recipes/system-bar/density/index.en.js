(async () => {
  await customElements.whenDefined('sf-alert-bar');
  document.querySelectorAll('[data-demo="density-bar"]').forEach((bar) => {
    bar.items = [
      {id: 'licence', level: 'warning', text: 'Your SIMAI Pro license expires November 30.', action: {label: 'Renew', href: '#licence'}, acknowledge: {label: 'Mark as read'}},
      {id: 'trial', level: 'info', text: 'Your trial ends in 9 days.', acknowledge: {label: 'Mark as read'}},
    ];
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  });
})();
