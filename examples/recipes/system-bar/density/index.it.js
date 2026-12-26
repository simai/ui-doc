(async () => {
  await customElements.whenDefined('sf-alert-bar');
  document.querySelectorAll('[data-demo="density-bar"]').forEach((bar) => {
    bar.items = [
      {id: 'licence', level: 'warning', text: 'La licenza SIMAI Pro scade il 30 novembre.', action: {label: 'Rinnova', href: '#licence'}, acknowledge: {label: 'Contrassegna come letto'}},
      {id: 'trial', level: 'info', text: 'Il processo termina in 9 giorni.', acknowledge: {label: 'Contrassegna come letto'}},
    ];
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  });
})();
