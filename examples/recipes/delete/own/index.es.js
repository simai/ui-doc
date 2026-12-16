// Elimina de inmediato el filtro personal: no afecta a otras personas y se puede recuperar.
// La notificación identifica el filtro eliminado y ofrece «Deshacer» mientras está visible.
const views = [
  {id: 'v1', text: 'Mis pedidos de la semana', supporting: 'Estado: nuevo, pagado', icon: 'filter_alt'},
  {id: 'v2', text: 'Sin respuesta desde hace más de un día', supporting: 'Sin respuesta y creado hace más de un día', icon: 'filter_alt'},
  {id: 'v3', text: 'Pedidos grandes', supporting: 'Importe: desde 500,00 €', icon: 'filter_alt'},
];

const initialize = async () => {
  await Promise.all(['sf-list'].map((tag) => customElements.whenDefined(tag)));
  const list = document.querySelector('#own-views');
  const toasts = document.querySelector('#own-toasts');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  const render = () => list.setItems({items: views, options: {hasMore: false}});
  list.actions = [{id: 'delete', text: 'Eliminar', icon: 'delete', destructive: true}];

  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action !== 'delete') return;
    const at = views.findIndex((view) => view.id === event.detail.ids[0]);
    if (at < 0) return;
    const [removed] = views.splice(at, 1);
    render();
    const toast = document.createElement('sf-toast');
    toast.setAttribute('icon', 'delete');
    toast.setAttribute('title', `Filtro «${removed.text}» eliminado`);
    toast.setAttribute('action-text', 'Deshacer');
    toast.setAttribute('action', 'undo');
    toast.setAttribute('duration', '8000');
    toast.addEventListener('sf-toast-action', () => {
      views.splice(Math.min(at, views.length), 0, removed);
      render();
      toast.remove();
    });
    toasts.append(toast);
  });

  render();
};

initialize();
