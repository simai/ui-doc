(async () => {
  await customElements.whenDefined('sf-alert-bar');
  document.querySelectorAll('[data-demo="density-bar"]').forEach((bar) => {
    bar.items = [
      {id: 'licence', level: 'warning', text: 'Licence SIMAI Pro Il se termine. 30 novembre.', action: {label: 'Prolonger', href: '#licence'}, acknowledge: {label: 'Lu.'}},
      {id: 'trial', level: 'info', text: 'Période d’essai : temps restant 9 jours.', acknowledge: {label: 'Lu.'}},
    ];
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  });
})();
