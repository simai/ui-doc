// Die Website liefert die Ergebnisse. Hier durchsucht der Provider eine kleine Liste im Speicher wie einen statischen Index. Eine Website kann ihren Index oder ihre API abfragen.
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
      ? `Gewählte Aktion: ${event.detail.action}.`
      : `Gewählte Seite: ${event.detail.href}.`;
  });
};

initialize();
