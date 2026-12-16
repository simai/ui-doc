(async () => {
  await customElements.whenDefined('sf-alert-bar');
  document.querySelectorAll('[data-demo="density-bar"]').forEach((bar) => {
    bar.items = [
      {id: 'licence', level: 'warning', text: 'La licencia de SIMAI Pro caduca el 30 de noviembre.', action: {label: 'Renovar', href: '#licence'}, acknowledge: {label: 'Leído'}},
      {id: 'trial', level: 'info', text: 'Período de prueba: quedan 9 días.', acknowledge: {label: 'Leído'}},
    ];
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  });
})();
