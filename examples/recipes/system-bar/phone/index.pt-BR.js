(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const admin = document.querySelector('#phone-admin');
  const site = document.querySelector('#phone-site');
  admin.items = [
    {id: 'disk', level: 'error', text: 'O disco está 98% cheio. Em breve, os sites não conseguirão salvar arquivos nem alterações no banco de dados.', source: 'Servidor', action: {label: 'Liberar espaço', href: '#disk'}},
    {id: 'licence', level: 'warning', text: 'Sua licença SIMAI Pro expira em 30 de novembro.', action: {label: 'Renovar', href: '#licence'}, acknowledge: {label: 'Marcar como lida'}},
  ];
  site.items = [{id: 'site', level: 'info', text: 'O site será atualizado das 02:00 às 03:00 horário de Brasília. As encomendas serão retomadas após 03:00.'}];
  [admin, site].forEach((bar) => bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault()));
})();
