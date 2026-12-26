(async () => {
  await customElements.whenDefined('sf-alert-bar');
  document.querySelectorAll('[data-demo="density-bar"]').forEach((bar) => {
    bar.items = [
      {id: 'licence', level: 'warning', text: 'Die Lizenz für SIMAI Pro läuft am 30. November ab.', action: {label: 'Verlängern', href: '#licence'}, acknowledge: {label: 'Gelesen'}},
      {id: 'trial', level: 'info', text: 'Der Testzeitraum endet in 9 Tagen.', acknowledge: {label: 'Gelesen'}},
    ];
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  });
})();
