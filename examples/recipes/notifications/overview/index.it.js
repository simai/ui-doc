// La campanella apre le notifiche e conta quelle ancora da leggere. Aprire una riga la segna come
// letta. «Segna tutte come lette» le aggiorna in blocco, mentre «Da leggere» filtra quelle rimaste. I
// gruppi giornalieri seguono il fuso orario del lettore.
const now = new Date();
const at = (days, hours, minutes) => {
  const date = new Date(now);
  date.setDate(date.getDate() - days);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};
const notes = [
  {id: 'n1', text: 'Nuovo ordine 1042', supporting: 'Anna Belli · 3.490,00 €', icon: 'shopping_bag', date: at(0, 9, 41), unread: true},
  {id: 'n2', text: 'Backup non riuscito', supporting: 'Disco pieno', icon: 'error', date: at(0, 4, 0), unread: true},
  {id: 'n3', text: 'Recensione di «Travel Mug»', supporting: '5 stelle · «Mantenere le bevande calde tutto il giorno»', icon: 'reviews', date: at(1, 18, 12), unread: true},
  {id: 'n4', text: 'Pagamento ricevuto per ordine 1039', supporting: 'Luca Sarti · 6.750,00 €', icon: 'payments', date: at(1, 11, 30)},
  {id: 'n5', text: 'Certificato rinnovato', supporting: 'vento-del-nord.example.it al 14 dicembre', icon: 'verified', date: at(3, 10, 0)},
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
      .map(({unread: isUnread, ...note}) => ({...note, badge: isUnread ? {text: 'Nuovo', tone: 'info'} : undefined}));
    list.setItems({items: rows, options: {hasMore: false}});
    bell.setAttribute('badge-count', String(unread));
    bell.setAttribute('badge-label', unread ? `${unread} non letto` : '');
    filter.items = [{value: 'all', label: 'Tutti'}, {value: 'unread', label: 'Non letto', count: unread}];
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
