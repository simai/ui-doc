// Um cabeçalho com as quatro soluções: busca, idioma, tema e o menu do usuário.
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

const languages = [{code: 'pt-BR', name: 'Português (Brasil)'}, {code: 'en', name: 'English'}];

const initialize = async () => {
  const root = document.querySelector('[data-solution-header]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-header-site', 'sf-search', 'sf-menu-context', 'sf-avatar'].map((tag) => customElements.whenDefined(tag)));
  const result = root.querySelector('[data-header-result]');

  const search = root.querySelector('sf-search');
  search.provider = provider;
  search.addEventListener('sf-search-navigate', (event) => {
    event.preventDefault();
    result.textContent = `Busca: página selecionada ${event.detail.href ?? event.detail.action}.`;
  });

  const languageButton = root.querySelector('[data-header-language]');
  const languageMenu = root.querySelector('[data-header-language-menu]');
  let language = 'pt-BR';
  const renderLanguages = () => {
    languageMenu.entries = languages.map((item) => ({id: item.code, text: item.name, lang: item.code, kind: 'radio', checked: item.code === language}));
  };
  renderLanguages();
  languageButton.addEventListener('click', () => languageMenu.toggleFor(languageButton));
  languageMenu.addEventListener('sf-menu-context-select', (event) => {
    language = event.detail.id;
    SF.language.use(language);
    root.lang = language;
    const name = languages.find((item) => item.code === language).name;
    languageButton.setAttribute('aria-label', `Idioma: ${name}`);
    renderLanguages();
    result.textContent = `Idioma: ${name}.`;
  });

  const avatar = root.querySelector('[data-header-user]');
  const userMenu = root.querySelector('[data-header-user-menu]');
  userMenu.entries = [
    {type: 'heading', text: 'Ana Braga'},
    {id: 'profile', text: 'Perfil', icon: 'person'},
    {id: 'settings', text: 'Configurações', icon: 'settings'},
    {type: 'separator'},
    {id: 'sign-out', text: 'Sair', icon: 'logout'},
  ];
  const openUser = () => userMenu.toggleFor(avatar, {align: 'end'});
  avatar.addEventListener('click', openUser);
  avatar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openUser(); }
  });
  userMenu.addEventListener('sf-menu-context-select', (event) => {
    result.textContent = `Menu do usuário: ${event.detail.id}.`;
  });
};

initialize();
