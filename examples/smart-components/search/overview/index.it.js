// Il sito fornisce i risultati. Qui il provider consulta un piccolo indice in memoria; in un sito reale può caricare un indice oppure interrogare un’API.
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
        "Componenti smart",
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
        "Componenti smart",
        "Navigazione"
      ],
      "href": "/it/smart/navigation/pagination/",
      "icon": "last_page"
    },
    {
      "id": "contents",
      "group": "components",
      "title": "Indice della pagina",
      "path": [
        "Componenti smart",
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
        "Nozioni di base",
        "Colore"
      ],
      "href": "/it/guide/colour/all-tokens/",
      "icon": "contrast",
      "text": "tema colore"
    },
    {
      "id": "quick-start",
      "group": "pages",
      "title": "Guida rapida",
      "path": [
        "Guida",
        "Introduzione"
      ],
      "href": "/it/guide/introduction/quick-start/",
      "icon": "rocket_launch",
      "text": "integrazione cdn npm"
    },
    {
      "id": "theme",
      "group": "actions",
      "title": "Cambia tema",
      "path": "Team",
      "action": "theme",
      "icon": "contrast",
      "shortcut": "⇧⌘L"
    },
    {
      "id": "copy-link",
      "group": "actions",
      "title": "Copia il collegamento alla pagina",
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
    // L’esempio mostra la selezione senza lasciare la pagina.
    event.preventDefault();
    if (status) status.textContent = event.detail.action
      ? `Azione selezionata: ${event.detail.action}.`
      : `Pagina selezionata: ${event.detail.href}.`;
  });
};

initialize();
