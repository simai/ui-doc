// Os resultados vêm do site. Este provedor responde a partir de uma pequena lista em memória, como um índice estático; um site real obtém seu índice ou sua API.
const data = {
  "groups": [
    {
      "id": "pages",
      "label": "Páginas"
    },
    {
      "id": "components",
      "label": "Componentes"
    },
    {
      "id": "actions",
      "label": "Ações"
    }
  ],
  "popular": [
    "tabela",
    "tema",
    "botão"
  ],
  "items": [
    {
      "id": "buttons",
      "group": "components",
      "title": "Botões",
      "path": [
        "Componentes inteligentes",
        "Ações"
      ],
      "href": "/pt-br/smart/actions/buttons/",
      "icon": "smart_button"
    },
    {
      "id": "pagination",
      "group": "components",
      "title": "Paginação",
      "path": [
        "Componentes inteligentes",
        "Navegação"
      ],
      "href": "/pt-br/smart/navigation/pagination/",
      "icon": "last_page"
    },
    {
      "id": "contents",
      "group": "components",
      "title": "Sumário",
      "path": [
        "Componentes inteligentes",
        "Navegação"
      ],
      "href": "/pt-br/smart/navigation/contents/",
      "icon": "toc"
    },
    {
      "id": "table",
      "group": "pages",
      "title": "Tabela com moldura",
      "path": [
        "Utilitários",
        "Tabelas"
      ],
      "href": "/pt-br/utilities/tables/table-frame/",
      "icon": "table",
      "text": "moldura rolagem"
    },
    {
      "id": "themes",
      "group": "pages",
      "title": "Tema escuro",
      "path": [
        "Fundamentos",
        "Cor"
      ],
      "href": "/pt-br/guide/colour/all-tokens/",
      "icon": "contrast",
      "text": "tema cor"
    },
    {
      "id": "quick-start",
      "group": "pages",
      "title": "Primeiros passos",
      "path": [
        "Guia",
        "Introdução"
      ],
      "href": "/pt-br/guide/introduction/quick-start/",
      "icon": "rocket_launch",
      "text": "conexão cdn npm"
    },
    {
      "id": "theme",
      "group": "actions",
      "title": "Alterar tema",
      "path": "Equipe",
      "action": "theme",
      "icon": "contrast",
      "shortcut": "⇧⌘L"
    },
    {
      "id": "copy-link",
      "group": "actions",
      "title": "Copiar link da página",
      "path": "Equipe",
      "action": "copy-link",
      "icon": "link"
    }
  ]
};

const words = (text) => String(text ?? '').toLowerCase();
const provider = async (query) => {
  const q = words(query).trim();
  if (!q) return {groups: data.groups, popular: data.popular, items: data.items.filter((item) => item.action)};
  const items = data.items.filter((item) => q.split(/\s+/).every((word) => words([item.title, item.path, item.text].flat().join(' ')).includes(word)));
  return {groups: data.groups, popular: data.popular, items};
};

const initialize = async () => {
  await customElements.whenDefined('sf-search');
  const search = document.querySelector('#search-overview');
  if (!search || search.dataset.exampleReady === 'true') return;
  search.dataset.exampleReady = 'true';
  search.provider = provider;
  const status = document.querySelector('#search-overview-status');
  search.addEventListener('sf-search-navigate', (event) => {
    // O exemplo permanece nessa página: ele relata a escolha em vez de seguir com ela.
    event.preventDefault();
    if (status) status.textContent = event.detail.action
      ? `Ação selecionada: ${event.detail.action}.`
      : `Página selecionada: ${event.detail.href}.`;
  });
};

initialize();
