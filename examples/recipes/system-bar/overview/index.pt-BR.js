(async () => {
  const messages = {
    disk: {id: 'disk', level: 'error', text: 'O disco está 98% cheio. Em breve, os sites não conseguirão salvar arquivos nem alterações no banco de dados.', source: 'Servidor', time: '2026-11-14T08:58:00+03:00', action: {label: 'Liberar espaço', href: '#disk'}},
    down: {id: 'down', level: 'error', text: 'shop.example.com não respondeu por 12 minutos.', source: 'Site: shop.example.com', time: '2026-11-14T08:48:00+03:00', action: {label: 'Abrir site', href: '#site'}},
    licence: {id: 'licence', level: 'warning', text: 'A sua licença SIMAI Pro expira em 30 de novembro. As atualizações pararão após essa data.', source: 'Licença', time: '2026-11-14T07:00:00+03:00', action: {label: 'Renovar', href: '#licence'}, acknowledge: {label: 'Marcar como lida'}},
    trial: {id: 'trial', level: 'info', text: 'Seu julgamento termina em 9 dias.', source: 'Plano', time: '2026-11-14T06:00:00+03:00', action: {label: 'Escolha um plano', href: '#tariff'}, acknowledge: {label: 'Marcar como lida'}},
  };
  const sets = {
    one: [messages.licence],
    many: [messages.licence, messages.disk, messages.down, messages.trial],
    error: [messages.disk],
    none: [],
  };
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#bar-main');
  const seen = new Set();
  let current = 'many';
  const show = () => { bar.items = sets[current].filter((item) => !seen.has(item.id)); };
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => { seen.add(event.detail?.id); show(); });
  document.querySelector('#bar-state').addEventListener('sf-button-group-change', (event) => {
    current = event.detail?.value ?? current;
    seen.clear();
    show();
  });
  show();
})();
