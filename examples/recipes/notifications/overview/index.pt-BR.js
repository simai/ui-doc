// As notificações abrem a partir do sino na barra. Linhas não lidas carregam um “Novo”
// O crachá e o sino contam-los; abrindo uma linha lê-lo, “Marcar tudo como lido”
// lê cada linha, e “não lida” mostra apenas o que resta. As linhas são
// Agrupados por dia no fuso horário do leitor.
const now = new Date();
const at = (days, hours, minutes) => {
  const date = new Date(now);
  date.setDate(date.getDate() - days);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};
const notes = [
  {id: 'n1', text: 'Novo pedido 1042', supporting: 'Ana Barros · R$ 3.490,00', icon: 'shopping_bag', date: at(0, 9, 41), unread: true},
  {id: 'n2', text: 'Falha no backup', supporting: 'Disco cheio', icon: 'error', date: at(0, 4, 0), unread: true},
  {id: 'n3', text: 'Revisão de “Travel mug”', supporting: '5 estrelas · “Mantém bebidas quentes o dia todo”', icon: 'reviews', date: at(1, 18, 12), unread: true},
  {id: 'n4', text: 'Pagamento recebido por ordem 1039', supporting: 'Olavo Silva · R$ 6.750,00', icon: 'payments', date: at(1, 11, 30)},
  {id: 'n5', text: 'Certificado renovado', supporting: 'nord-wind.ru até 14 de dezembro', icon: 'verified', date: at(3, 10, 0)},
];

const initialize = async () => {
  await Promise.all(['sf-list', 'sf-popover', 'sf-segmented', 'sf-button-icon'].map((tag) => customElements.whenDefined(tag)));
  const root = document.querySelector('#notify-root');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  const list = document.querySelector('#notify-list');
  const bell = document.querySelector('#notify-bell');
  const filter = document.querySelector('#notify-filter');
  const readAll = document.querySelector('#notify-read-all');
  let shown = 'all';

  const render = () => {
    const unread = notes.filter((note) => note.unread).length;
    const rows = notes
      .filter((note) => shown === 'all' || note.unread)
      .map(({unread: isUnread, ...note}) => ({...note, badge: isUnread ? {text: 'Novo', tone: 'info'} : undefined}));
    list.setItems({items: rows, options: {hasMore: false}});
    bell.setAttribute('badge-count', String(unread));
    bell.setAttribute('badge-label', unread ? `${unread} não lida` : '');
    filter.items = [{value: 'all', label: 'Todos'}, {value: 'unread', label: 'Não lidas', count: unread}];
    filter.value = shown;
    readAll.toggleAttribute('disabled', !unread);
  };

  list.addEventListener('sf-list-open', (event) => {
    const note = notes.find((entry) => entry.id === event.detail.id);
    if (note) note.unread = false;
    render();
  });
  readAll.addEventListener('click', () => {
    notes.forEach((note) => { note.unread = false; });
    render();
    docara.example.log('read-all', {});
  });
  filter.addEventListener('change', (event) => {
    shown = event.detail.value;
    render();
  });

  render();
};

initialize();
