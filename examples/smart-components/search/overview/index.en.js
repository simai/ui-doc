// The results come from the site. This provider answers from a small list in
// memory, as a static index would; a real site fetches its index or its API.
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

const initialize = async () => {
  await customElements.whenDefined('sf-search');
  const search = document.querySelector('#search-overview');
  if (!search || search.dataset.exampleReady === 'true') return;
  search.dataset.exampleReady = 'true';
  search.provider = provider;
  const status = document.querySelector('#search-overview-status');
  search.addEventListener('sf-search-navigate', (event) => {
    // The example stays on this page: it reports the choice instead of following it.
    event.preventDefault();
    if (status) status.textContent = event.detail.action
      ? `Selected action: ${event.detail.action}.`
      : `Selected page: ${event.detail.href}.`;
  });
};

initialize();
