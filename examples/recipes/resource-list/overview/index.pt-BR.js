// Lista de recursos: a página é proprietária dos dados, a lista é proprietária das linhas. Pesquisar e
// o “Todos / Com problemas” filtro interruptor a mesma matriz; um resultado vazio mostra a lista de
// estado vazio com um caminho de volta. Uma linha abre o registro, o Mais ações (⋯) menu
// o resto; deletar passa pela receita de apagar. O exemplo
// O log mostra o que a página recebe.
const sites = [
  {id: 's1', text: 'Loja Vento Norte', supporting: 'Norte-wind.example · Loja', icon: 'storefront', state: 'on'},
  {id: 's2', text: 'site da empresa', supporting: 'simai.example · site de negócios', icon: 'language', state: 'on'},
  {id: 's3', text: 'Blog de viagens', supporting: 'viagens-notes.example · Blog', icon: 'article', state: 'on', badge: {text: 'Certificado', tone: 'warning'}},
  {id: 's4', text: 'Página de destino da venda da primavera', supporting: 'spring.north-wind.example · Página de destino', icon: 'campaign', state: 'off', badge: {text: 'Parado', tone: 'neutral'}},
  {id: 's5', text: 'Documentação API', supporting: 'docs.simai.exemplo · Documentação', icon: 'menu_book', state: 'on'},
  {id: 's6', text: 'Portal de parceiros', supporting: 'partners.simai.exemplo · Portal', icon: 'handshake', state: 'on', badge: {text: 'Sem backup', tone: 'error'}},
  {id: 's7', text: '2024 Arquivo de Notícias', supporting: 'Notícias-2024.simai.example · Blog', icon: 'article', state: 'off', badge: {text: 'Parado', tone: 'neutral'}},
  {id: 's8', text: 'Coding escola', supporting: 'código-school.example · Cursos', icon: 'school', state: 'on'},
  {id: 's9', text: 'Jardim Rua Café', supporting: 'gardenstreet.example · site de negócios', icon: 'local_cafe', state: 'on'},
];

// A lista move seu estado vazio entalhado enquanto desenha seu primeiro quadro:
// Espere alguns quadros para ele, em vez de lê-lo no meio do movimento.
const settled = async (selector) => {
  for (let frame = 0; frame < 30; frame++) {
    const element = document.querySelector(selector);
    if (element) return element;
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  return null;
};

const initialize = async () => {
  await Promise.all(['sf-list', 'sf-input', 'sf-segmented', 'sf-empty-state'].map((tag) => customElements.whenDefined(tag)));
  const list = document.querySelector('#sites');
  const search = document.querySelector('#sites-search');
  const state = document.querySelector('#sites-state');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';

  let query = '';
  let shown = 'all';
  const render = () => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const items = sites.filter((site) => (shown === 'all' || Boolean(site.badge))
      && words.every((word) => `${site.text} ${site.supporting}`.toLowerCase().includes(word)));
    // Um site parado não tem nada a parar: sua linha estreita o menu.
    list.setItems({items: items.map((site) => (site.state === 'off' ? {...site, actions: ['visit', 'copy']} : site)), options: {hasMore: false}});
  };

  list.actions = [
    {id: 'visit', text: 'Abrir site', icon: 'open_in_new'},
    {id: 'copy', text: 'domínio de cópia', icon: 'content_copy'},
    {id: 'stop', text: 'Parar', icon: 'pause_circle'},
  ];

  search.addEventListener('input', () => {
    query = String(search.value ?? '');
    render();
  });
  state.addEventListener('change', (event) => {
    shown = event.detail.value;
    render();
  });
  const empty = await settled('#sites-empty');
  empty.actions = [{id: 'reset', text: 'Mostrar tudo', appearance: 'outline'}];
  empty.addEventListener('sf-empty-state-action', () => {
    query = '';
    shown = 'all';
    search.value = '';
    state.value = 'all';
    render();
  });
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action !== 'stop') return;
    const site = sites.find((entry) => entry.id === event.detail.ids[0]);
    if (!site) return;
    site.state = 'off';
    site.badge = {text: 'Parado', tone: 'neutral'};
    render();
  });

  render();
};

initialize();
