(async () => {
  await customElements.whenDefined('sf-alert-bar');
  document.querySelectorAll('[data-demo="density-bar"]').forEach((bar) => {
    bar.items = [
      {id: 'licence', level: 'warning', text: 'Sua licença SIMAI Pro expira em 30 de novembro.', action: {label: 'Renovar', href: '#licence'}, acknowledge: {label: 'Marcar como lida'}},
      {id: 'trial', level: 'info', text: 'Seu julgamento termina em 9 dias.', acknowledge: {label: 'Marcar como lida'}},
    ];
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  });
})();
