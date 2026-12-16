// La campana de la barra abre las notificaciones y cuenta las que llevan la marca «Nuevo».
// Abrir una fila la marca como leída. «Marcar todas como leídas» actúa sobre toda la lista.
// «Sin leer» muestra solo las pendientes. Las filas se agrupan por día
// según la zona horaria de quien las consulta.
const now = new Date();
const at = (days, hours, minutes) => {
  const date = new Date(now);
  date.setDate(date.getDate() - days);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};
const notes = [
  {id: 'n1', text: 'Nuevo pedido 1042', supporting: 'Ana Beltrán · 34,90 €', icon: 'shopping_bag', date: at(0, 9, 41), unread: true},
  {id: 'n2', text: 'No se ha creado la copia de seguridad', supporting: 'Espacio insuficiente en disco', icon: 'error', date: at(0, 4, 0), unread: true},
  {id: 'n3', text: 'Reseña del producto «Taza térmica»', supporting: '5 estrellas · «Mantiene el calor todo el día»', icon: 'reviews', date: at(1, 18, 12), unread: true},
  {id: 'n4', text: 'Pedido pagado 1039', supporting: 'Óscar Sáez · 67,50 €', icon: 'payments', date: at(1, 11, 30)},
  {id: 'n5', text: 'Certificado renovado', supporting: 'nord-wind.example hasta 14 de diciembre', icon: 'verified', date: at(3, 10, 0)},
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
      .map(({unread: isUnread, ...note}) => ({...note, badge: isUnread ? {text: 'Nuevo', tone: 'info'} : undefined}));
    list.setItems({items: rows, options: {hasMore: false}});
    bell.setAttribute('badge-count', String(unread));
    bell.setAttribute('badge-label', unread ? `${unread} sin leer` : '');
    filter.items = [{value: 'all', label: 'Todas'}, {value: 'unread', label: 'Sin leer', count: unread}];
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
