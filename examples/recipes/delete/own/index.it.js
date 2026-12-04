// Elimina subito il filtro personale. Non riguarda altri utenti e può essere ripristinato. La notifica
// nomina il filtro e offre «Annulla» finché resta visibile.
const views = [
  {id: 'v1', text: 'I miei ordini questa settimana', supporting: 'Stato: nuovo o pagato', icon: 'filter_alt'},
  {id: 'v2', text: 'Nessuna risposta per oltre un giorno', supporting: 'Nessuna risposta, creato più di un giorno fa', icon: 'filter_alt'},
  {id: 'v3', text: 'Grandi ordini', supporting: 'Importo: almeno 50.000,00 €', icon: 'filter_alt'},
];

const initialize = async () => {
  await Promise.all(['sf-list'].map((tag) => customElements.whenDefined(tag)));
  const list = document.querySelector('#own-views');
  const toasts = document.querySelector('#own-toasts');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  const render = () => list.setItems({items: views, options: {hasMore: false}});
  list.actions = [{id: 'delete', text: 'Elimina', icon: 'delete', destructive: true}];

  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action !== 'delete') return;
    const at = views.findIndex((view) => view.id === event.detail.ids[0]);
    if (at < 0) return;
    const [removed] = views.splice(at, 1);
    render();
    const toast = document.createElement('sf-toast');
    toast.setAttribute('icon', 'delete');
    toast.setAttribute('title', `Filtro «${removed.text}« soppressa`);
    toast.setAttribute('action-text', 'Ripristina');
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
