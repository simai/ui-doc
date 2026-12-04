// Um filtro pessoal é apagado de uma vez: ninguém mais o perde e pode ser
// O brinde nomeia o que foi e oferece “Restaurar” para sua vida.
const views = [
  {id: 'v1', text: 'Minhas ordens esta semana', supporting: 'Estado: novo ou pago', icon: 'filter_alt'},
  {id: 'v2', text: 'Não há resposta para mais de um dia', supporting: 'Nenhuma resposta, criada há mais de um dia', icon: 'filter_alt'},
  {id: 'v3', text: 'Grandes encomendas', supporting: 'Quantidade: pelo menos R$ 50.000,00', icon: 'filter_alt'},
];

const initialize = async () => {
  await Promise.all(['sf-list'].map((tag) => customElements.whenDefined(tag)));
  const list = document.querySelector('#own-views');
  const toasts = document.querySelector('#own-toasts');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  const render = () => list.setItems({items: views, options: {hasMore: false}});
  list.actions = [{id: 'delete', text: 'Excluir', icon: 'delete', destructive: true}];

  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action !== 'delete') return;
    const at = views.findIndex((view) => view.id === event.detail.ids[0]);
    if (at < 0) return;
    const [removed] = views.splice(at, 1);
    render();
    const toast = document.createElement('sf-toast');
    toast.setAttribute('icon', 'delete');
    toast.setAttribute('title', `Filtro “${removed.text}deletado`);
    toast.setAttribute('action-text', 'Restaurar');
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
