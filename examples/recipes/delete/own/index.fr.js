// Un filtre personnel se supprime immédiatement : personne d’autre n’en perd l’accès et il peut être restauré. La notification nomme le filtre et propose « Rétablir » tant qu’elle reste visible.
const views = [
  {id: 'v1', text: 'Mes ordres cette semaine', supporting: 'État : nouveau ou payé', icon: 'filter_alt'},
  {id: 'v2', text: 'Pas de réponse depuis plus d’un jour', supporting: 'Pas de réponse, créée il y a un jour', icon: 'filter_alt'},
  {id: 'v3', text: 'Grandes commandes', supporting: 'Montant: de 50 000 €', icon: 'filter_alt'},
];

const initialize = async () => {
  await Promise.all(['sf-list'].map((tag) => customElements.whenDefined(tag)));
  const list = document.querySelector('#own-views');
  const toasts = document.querySelector('#own-toasts');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  const render = () => list.setItems({items: views, options: {hasMore: false}});
  list.actions = [{id: 'delete', text: 'Supprimer', icon: 'delete', destructive: true}];

  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action !== 'delete') return;
    const at = views.findIndex((view) => view.id === event.detail.ids[0]);
    if (at < 0) return;
    const [removed] = views.splice(at, 1);
    render();
    const toast = document.createElement('sf-toast');
    toast.setAttribute('icon', 'delete');
    toast.setAttribute('title', `Filtre «${removed.text}» Supprimé.`);
    toast.setAttribute('action-text', 'Rétablir');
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
