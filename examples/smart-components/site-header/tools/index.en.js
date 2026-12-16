// One header with all four solutions: search, language, theme and the user menu.
const data = {
  "groups": [
    {
      "id": "pages",
      "label": "Pages"
    },
    {
      "id": "components",
      "label": "Components"
    },
    {
      "id": "actions",
      "label": "Actions"
    }
  ],
  "popular": [
    "spreadsheet",
    "theme",
    "button"
  ],
  "items": [
    {
      "id": "buttons",
      "group": "components",
      "title": "Buttons",
      "path": [
        "Smart components",
        "Actions"
      ],
      "href": "/en/smart/actions/buttons/",
      "icon": "smart_button"
    },
    {
      "id": "pagination",
      "group": "components",
      "title": "Pagination",
      "path": [
        "Smart components",
        "Navigation"
      ],
      "href": "/en/smart/navigation/pagination/",
      "icon": "last_page"
    },
    {
      "id": "contents",
      "group": "components",
      "title": "Table of contents",
      "path": [
        "Smart components",
        "Navigation"
      ],
      "href": "/en/smart/navigation/contents/",
      "icon": "toc"
    },
    {
      "id": "table",
      "group": "pages",
      "title": "Table with a border",
      "path": [
        "Utilities",
        "Tables"
      ],
      "href": "/en/utilities/tables/table-frame/",
      "icon": "table",
      "text": "border scroll"
    },
    {
      "id": "themes",
      "group": "pages",
      "title": "Dark theme",
      "path": [
        "Basics",
        "Color"
      ],
      "href": "/en/guide/colour/all-tokens/",
      "icon": "contrast",
      "text": "theme color"
    },
    {
      "id": "quick-start",
      "group": "pages",
      "title": "Quick start",
      "path": [
        "Guide",
        "Introduction"
      ],
      "href": "/en/guide/introduction/quick-start/",
      "icon": "rocket_launch",
      "text": "setup cdn npm"
    },
    {
      "id": "theme",
      "group": "actions",
      "title": "Switch theme",
      "path": "Team",
      "action": "theme",
      "icon": "contrast",
      "shortcut": "⇧⌘L"
    },
    {
      "id": "copy-link",
      "group": "actions",
      "title": "Copy page link",
      "path": "Team",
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

const languages = [{code: 'ru', name: 'Russian'}, {code: 'en', name: 'English'}];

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
    result.textContent = `Search: selected page ${event.detail.href ?? event.detail.action}.`;
  });

  const languageButton = root.querySelector('[data-header-language]');
  const languageMenu = root.querySelector('[data-header-language-menu]');
  let language = 'ru';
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
    languageButton.setAttribute('aria-label', `Language: ${name}`);
    renderLanguages();
    result.textContent = `Language: ${name}.`;
  });

  const avatar = root.querySelector('[data-header-user]');
  const userMenu = root.querySelector('[data-header-user-menu]');
  userMenu.entries = [
    {type: 'heading', text: 'Anna Belova'},
    {id: 'profile', text: 'Profile', icon: 'person'},
    {id: 'settings', text: 'Settings', icon: 'settings'},
    {type: 'separator'},
    {id: 'sign-out', text: 'Sign out', icon: 'logout'},
  ];
  const openUser = () => userMenu.toggleFor(avatar, {align: 'end'});
  avatar.addEventListener('click', openUser);
  avatar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openUser(); }
  });
  userMenu.addEventListener('sf-menu-context-select', (event) => {
    result.textContent = `User menu: ${event.detail.id}.`;
  });
};

initialize();
