// La cloche ouvre la liste et compte les entrées non lues. Ouvrir une entrée la marque comme lue ; « Tout marquer comme lu » les traite toutes. Le filtre « Non lues » affiche les entrées restantes.
const now = new Date();
const at = (days, hours, minutes) => {
  const date = new Date(now);
  date.setDate(date.getDate() - days);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};
const notes = [
  {id: 'n1', text: 'Nouvelle commande 1042', supporting: 'Anna Belova · 3 490 €', icon: 'shopping_bag', date: at(0, 9, 41), unread: true},
  {id: 'n2', text: 'La sauvegarde n’a pas été créée.', supporting: 'Disque plein', icon: 'error', date: at(0, 4, 0), unread: true},
  {id: 'n3', text: 'Avis sur le produit « Mug isotherme »', supporting: '5 Étoiles · « Il garde la chaleur toute la journée.»', icon: 'reviews', date: at(1, 18, 12), unread: true},
  {id: 'n4', text: 'Le commande a été réglée. 1039', supporting: 'Oleg Safin · 6 750 €', icon: 'payments', date: at(1, 11, 30)},
  {id: 'n5', text: 'Certificat prorogé', supporting: 'vent-du-nord.example jusqu’à 14 décembre', icon: 'verified', date: at(3, 10, 0)},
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
      .map(({unread: isUnread, ...note}) => ({...note, badge: isUnread ? {text: 'Nouveau', tone: 'info'} : undefined}));
    list.setItems({items: rows, options: {hasMore: false}});
    bell.setAttribute('badge-count', String(unread));
    bell.setAttribute('badge-label', unread ? `${unread} Non lus` : '');
    filter.items = [{value: 'all', label: 'Tous'}, {value: 'unread', label: 'Messages non lus', count: unread}];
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
