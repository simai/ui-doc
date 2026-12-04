// Suche, Sprachauswahl, Farbschema und Benutzermenü in einer Kopfzeile.
const data = {
  "groups": [
    {
      "id": "pages",
      "label": "Seiten"
    },
    {
      "id": "components",
      "label": "Komponenten"
    },
    {
      "id": "actions",
      "label": "Aktionen"
    }
  ],
  "popular": [
    "Tabelle",
    "Farbschema",
    "Schaltfläche"
  ],
  "items": [
    {
      "id": "buttons",
      "group": "components",
      "title": "Schaltflächen",
      "path": [
        "Smart-Komponenten",
        "Aktionen"
      ],
      "href": "/de/smart/actions/buttons/",
      "icon": "smart_button"
    },
    {
      "id": "pagination",
      "group": "components",
      "title": "Seitennavigation",
      "path": [
        "Smart-Komponenten",
        "Navigation"
      ],
      "href": "/en/smart/navigation/pagination/",
      "icon": "last_page"
    },
    {
      "id": "contents",
      "group": "components",
      "title": "Inhaltsverzeichnis",
      "path": [
        "Smart-Komponenten",
        "Navigation"
      ],
      "href": "/en/smart/navigation/contents/",
      "icon": "toc"
    },
    {
      "id": "table",
      "group": "pages",
      "title": "Tabelle mit Rahmen",
      "path": [
        "Hilfsklassen",
        "Tabellen"
      ],
      "href": "/de/utilities/tables/table-frame/",
      "icon": "table",
      "text": "Rahmen scrollen"
    },
    {
      "id": "themes",
      "group": "pages",
      "title": "Dunkles Farbschema",
      "path": [
        "Grundlagen",
        "Farbe"
      ],
      "href": "/de/guide/colour/all-tokens/",
      "icon": "contrast",
      "text": "Farbschema Farbe"
    },
    {
      "id": "quick-start",
      "group": "pages",
      "title": "Schnelleinstieg",
      "path": [
        "Handbuch",
        "Einführung"
      ],
      "href": "/de/guide/introduction/quick-start/",
      "icon": "rocket_launch",
      "text": "Einrichtung CDN npm"
    },
    {
      "id": "theme",
      "group": "actions",
      "title": "Farbschema wechseln",
      "path": "Befehl",
      "action": "theme",
      "icon": "contrast",
      "shortcut": "⇧⌘L"
    },
    {
      "id": "copy-link",
      "group": "actions",
      "title": "Seitenlink kopieren",
      "path": "Befehl",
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

const languages = [{code: 'de', name: 'Deutsch'}, {code: 'en', name: 'English'}];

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
    result.textContent = `Suche: ${event.detail.href ?? event.detail.action} ausgewählt.`;
  });

  const languageButton = root.querySelector('[data-header-language]');
  const languageMenu = root.querySelector('[data-header-language-menu]');
  let language = 'de';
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
    languageButton.setAttribute('aria-label', `Sprache: ${name}`);
    renderLanguages();
    result.textContent = `Sprache: ${name}.`;
  });

  const avatar = root.querySelector('[data-header-user]');
  const userMenu = root.querySelector('[data-header-user-menu]');
  userMenu.entries = [
    {type: 'heading', text: 'Anna Berger'},
    {id: 'profile', text: 'Profil', icon: 'person'},
    {id: 'settings', text: 'Einstellungen', icon: 'settings'},
    {type: 'separator'},
    {id: 'sign-out', text: 'Abmelden', icon: 'logout'},
  ];
  const openUser = () => userMenu.toggleFor(avatar, {align: 'end'});
  avatar.addEventListener('click', openUser);
  avatar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openUser(); }
  });
  userMenu.addEventListener('sf-menu-context-select', (event) => {
    result.textContent = `Benutzermenü: ${event.detail.id}.`;
  });
};

initialize();
