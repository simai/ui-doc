// Un encabezado con las cuatro soluciones: búsqueda, lenguaje, tema y menú de usuario.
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
      "label": "Acciones"
    }
  ],
  "popular": [
    "tabla",
    "tema",
    "botón"
  ],
  "items": [
    {
      "id": "buttons",
      "group": "components",
      "title": "Botones",
      "path": [
        "Componentes Smart",
        "Acciones"
      ],
      "href": "/es/smart/actions/buttons/",
      "icon": "smart_button"
    },
    {
      "id": "pagination",
      "group": "components",
      "title": "Paginación",
      "path": [
        "Componentes Smart",
        "Navegación"
      ],
      "href": "/es/smart/navigation/pagination/",
      "icon": "last_page"
    },
    {
      "id": "contents",
      "group": "components",
      "title": "Índice",
      "path": [
        "Componentes Smart",
        "Navegación"
      ],
      "href": "/es/smart/navigation/contents/",
      "icon": "toc"
    },
    {
      "id": "table",
      "group": "pages",
      "title": "Tabla con borde",
      "path": [
        "Utilidades",
        "Tablas"
      ],
      "href": "/es/utilities/tables/table-frame/",
      "icon": "table",
      "text": "borde desplazamiento"
    },
    {
      "id": "themes",
      "group": "pages",
      "title": "Tema oscuro",
      "path": [
        "Fundamentos",
        "Color"
      ],
      "href": "/es/guide/colour/all-tokens/",
      "icon": "contrast",
      "text": "tema color"
    },
    {
      "id": "quick-start",
      "group": "pages",
      "title": "Inicio rápido",
      "path": [
        "Guía",
        "Introducción"
      ],
      "href": "/es/guide/introduction/quick-start/",
      "icon": "rocket_launch",
      "text": "instalación cdn npm"
    },
    {
      "id": "theme",
      "group": "actions",
      "title": "Cambiar tema",
      "path": "Equipo",
      "action": "theme",
      "icon": "contrast",
      "shortcut": "⇧⌘L"
    },
    {
      "id": "copy-link",
      "group": "actions",
      "title": "Copiar enlace a la página",
      "path": "Equipo",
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

const languages = [{code: 'es', name: 'Español'}, {code: 'en', name: 'English'}];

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
    result.textContent = `Búsqueda: página seleccionada ${event.detail.href ?? event.detail.action}.`;
  });

  const languageButton = root.querySelector('[data-header-language]');
  const languageMenu = root.querySelector('[data-header-language-menu]');
  let language = 'es';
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
    {type: 'heading', text: 'Ana Beltrán'},
    {id: 'profile', text: 'Perfil', icon: 'person'},
    {id: 'settings', text: 'Ajustes', icon: 'settings'},
    {type: 'separator'},
    {id: 'sign-out', text: 'Cerrar sesión', icon: 'logout'},
  ];
  const openUser = () => userMenu.toggleFor(avatar, {align: 'end'});
  avatar.addEventListener('click', openUser);
  avatar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openUser(); }
  });
  userMenu.addEventListener('sf-menu-context-select', (event) => {
    result.textContent = `Menú de usuario: ${event.detail.id}.`;
  });
};

initialize();
