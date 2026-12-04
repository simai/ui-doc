// L’intestazione riunisce ricerca, lingua, tema e menu utente.
const data = {
  "groups": [
    {
      "id": "pages",
      "label": "Pagine"
    },
    {
      "id": "components",
      "label": "Componenti"
    },
    {
      "id": "actions",
      "label": "Azioni"
    }
  ],
  "popular": [
    "tabella",
    "tema",
    "pulsante"
  ],
  "items": [
    {
      "id": "buttons",
      "group": "components",
      "title": "Pulsanti",
      "path": [
        "Componenti Smart",
        "Azioni"
      ],
      "href": "/it/smart/actions/buttons/",
      "icon": "smart_button"
    },
    {
      "id": "pagination",
      "group": "components",
      "title": "Paginazione",
      "path": [
        "Componenti Smart",
        "Navigazione"
      ],
      "href": "/it/smart/navigation/pagination/",
      "icon": "last_page"
    },
    {
      "id": "contents",
      "group": "components",
      "title": "Sommario",
      "path": [
        "Componenti Smart",
        "Navigazione"
      ],
      "href": "/it/smart/navigation/contents/",
      "icon": "toc"
    },
    {
      "id": "table",
      "group": "pages",
      "title": "Tabella con cornice",
      "path": [
        "Utilità",
        "Tabelle"
      ],
      "href": "/it/utilities/tables/table-frame/",
      "icon": "table",
      "text": "cornice scorrimento"
    },
    {
      "id": "themes",
      "group": "pages",
      "title": "Tema scuro",
      "path": [
        "Fondamenti",
        "Colore"
      ],
      "href": "/it/guide/colour/all-tokens/",
      "icon": "contrast",
      "text": "tema colore"
    },
    {
      "id": "quick-start",
      "group": "pages",
      "title": "Avvio rapido",
      "path": [
        "Guida",
        "Introduzione"
      ],
      "href": "/it/guide/introduction/quick-start/",
      "icon": "rocket_launch",
      "text": "installazione CDN npm"
    },
    {
      "id": "theme",
      "group": "actions",
      "title": "Cambia tema",
      "path": "Comando",
      "action": "theme",
      "icon": "contrast",
      "shortcut": "⇧⌘L"
    },
    {
      "id": "copy-link",
      "group": "actions",
      "title": "Copia il link della pagina",
      "path": "Comando",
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

const languages = [{code: 'it', name: 'Italiano'}, {code: 'en', name: 'English'}];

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
    result.textContent = `Ricerca: pagina selezionata ${event.detail.href ?? event.detail.action}.`;
  });

  const languageButton = root.querySelector('[data-header-language]');
  const languageMenu = root.querySelector('[data-header-language-menu]');
  let language = 'it';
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
    languageButton.setAttribute('aria-label', `Lingua: ${name}`);
    renderLanguages();
    result.textContent = `Lingua: ${name}.`;
  });

  const avatar = root.querySelector('[data-header-user]');
  const userMenu = root.querySelector('[data-header-user-menu]');
  userMenu.entries = [
    {type: 'heading', text: 'Anna Bianchi'},
    {id: 'profile', text: 'Profilo', icon: 'person'},
    {id: 'settings', text: 'Impostazioni', icon: 'settings'},
    {type: 'separator'},
    {id: 'sign-out', text: 'Esci', icon: 'logout'},
  ];
  const openUser = () => userMenu.toggleFor(avatar, {align: 'end'});
  avatar.addEventListener('click', openUser);
  avatar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openUser(); }
  });
  userMenu.addEventListener('sf-menu-context-select', (event) => {
    result.textContent = `Menu utente: ${event.detail.id}.`;
  });
};

initialize();
