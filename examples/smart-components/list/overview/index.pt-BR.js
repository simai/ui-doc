// A lista possui apenas o layout: a página fornece as linhas, escreve de volta a linha aberta e realiza o que a ação solicita. O log de exemplo mostra os eventos.
const letters = [
  {id: 'l1', text: 'Convite para webinar', supporting: 'Alterado 27 de outubro', icon: 'mail'},
  {id: 'l2', text: 'Notícias de novembro', supporting: 'Rascunho', icon: 'mail'},
  {id: 'l3', text: 'Fatura de outubro', supporting: 'Enviado 3 210 destinatários', icon: 'mail'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-overview');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'copy', text: 'Copiar', icon: 'content_copy'},
    {id: 'delete', text: 'Excluir', icon: 'delete', destructive: true},
  ];
  list.setItems({items: letters, options: {hasMore: false}});
  list.selected = 'l2';
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
  list.addEventListener('sf-list-apply', (event) => {
    const [id] = event.detail.ids;
    if (event.detail.action === 'delete') list.detach(id);
  });
};

initialize();
