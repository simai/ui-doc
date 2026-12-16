// Réunit la recherche, les langues, le thème et le menu utilisateur dans le même en-tête.
const data = {
  "groups": [
    {
      "id": "pages",
      "label": "Pages"
    },
    {
      "id": "components",
      "label": "Composants"
    },
    {
      "id": "actions",
      "label": "Actions"
    }
  ],
  "popular": [
    "tableau",
    "thème",
    "bouton"
  ],
  "items": [
    {
      "id": "buttons",
      "group": "components",
      "title": "Boutons",
      "path": [
        "Composants Smart",
        "Actions"
      ],
      "href": "/fr/smart/actions/buttons/",
      "icon": "smart_button"
    },
    {
      "id": "pagination",
      "group": "components",
      "title": "Pagination",
      "path": [
        "Composants Smart",
        "Navigation"
      ],
      "href": "/en/smart/navigation/pagination/",
      "icon": "last_page"
    },
    {
      "id": "contents",
      "group": "components",
      "title": "Sommaire",
      "path": [
        "Composants Smart",
        "Navigation"
      ],
      "href": "/fr/smart/navigation/contents/",
      "icon": "toc"
    },
    {
      "id": "table",
      "group": "pages",
      "title": "Tableau avec bordure",
      "path": [
        "Utilitaires",
        "Tableaux"
      ],
      "href": "/fr/utilities/tables/table-frame/",
      "icon": "table",
      "text": "bordure défilement"
    },
    {
      "id": "themes",
      "group": "pages",
      "title": "Thème sombre",
      "path": [
        "Bases",
        "Couleur"
      ],
      "href": "/fr/guide/colour/all-tokens/",
      "icon": "contrast",
      "text": "thème couleur"
    },
    {
      "id": "quick-start",
      "group": "pages",
      "title": "Démarrage rapide",
      "path": [
        "Guide",
        "Introduction"
      ],
      "href": "/fr/guide/introduction/quick-start/",
      "icon": "rocket_launch",
      "text": "installation cdn npm"
    },
    {
      "id": "theme",
      "group": "actions",
      "title": "Changer le thème",
      "path": "Commande",
      "action": "theme",
      "icon": "contrast",
      "shortcut": "⇧⌘L"
    },
    {
      "id": "copy-link",
      "group": "actions",
      "title": "Copier le lien vers la page",
      "path": "Commande",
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

const languages = [{code: 'fr', name: 'Français'}, {code: 'en', name: 'English'}];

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
    result.textContent = `Recherche : sélection de ${event.detail.href ?? event.detail.action}.`;
  });

  const languageButton = root.querySelector('[data-header-language]');
  const languageMenu = root.querySelector('[data-header-language-menu]');
  let language = 'fr';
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
    languageButton.setAttribute('aria-label', `Langue : ${name}`);
    renderLanguages();
    result.textContent = `Langue : ${name}.`;
  });

  const avatar = root.querySelector('[data-header-user]');
  const userMenu = root.querySelector('[data-header-user-menu]');
  userMenu.entries = [
    {type: 'heading', text: 'Alice Bernard'},
    {id: 'profile', text: 'Profil', icon: 'person'},
    {id: 'settings', text: 'Paramètres', icon: 'settings'},
    {type: 'separator'},
    {id: 'sign-out', text: 'Se déconnecter', icon: 'logout'},
  ];
  const openUser = () => userMenu.toggleFor(avatar, {align: 'end'});
  avatar.addEventListener('click', openUser);
  avatar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openUser(); }
  });
  userMenu.addEventListener('sf-menu-context-select', (event) => {
    result.textContent = `Menu utilisateur: ${event.detail.id}.`;
  });
};

initialize();
