(async () => {
  const disk = {id: 'disk', level: 'error', text: 'O disco está 98% cheio. Em breve, os sites não conseguirão salvar arquivos nem alterações no banco de dados.', source: 'Servidor', action: {label: 'Liberar espaço', href: '#disk'}};
  const licence = {id: 'licence', level: 'warning', text: 'Sua licença SIMAI Pro expira em 30 de novembro.', source: 'Licença', action: {label: 'Renovar', href: '#licence'}, acknowledge: {label: 'Marcar como lida'}};
  const trial = {id: 'trial', level: 'info', text: 'Seu julgamento termina em 9 dias.', source: 'Plano', acknowledge: {label: 'Marcar como lida'}};
  const site = {id: 'site', level: 'info', text: 'O site será atualizado das 02:00 às 03:00 horário de Brasília. As encomendas serão retomadas após 03:00.'};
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
