// Le site fournit les résultats. Cet exemple interroge une liste en mémoire ; le site peut utiliser un index ou une API.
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

const initialize = async () => {
  await customElements.whenDefined('sf-search');
  const search = document.querySelector('#search-overview');
  if (!search || search.dataset.exampleReady === 'true') return;
  search.dataset.exampleReady = 'true';
  search.provider = provider;
  const status = document.querySelector('#search-overview-status');
  search.addEventListener('sf-search-navigate', (event) => {
    // Affiche la sélection sans quitter cet exemple.
    event.preventDefault();
    if (status) status.textContent = event.detail.action
      ? `Action choisie : ${event.detail.action}.`
      : `Page choisie : ${event.detail.href}.`;
  });
};

initialize();
