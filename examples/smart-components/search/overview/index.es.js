// Los resultados provienen del sitio. Este proveedor responde de una pequeña lista en memoria, como un índice estático; un sitio real obtiene su índice o su API.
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

const initialize = async () => {
  await customElements.whenDefined('sf-search');
  const search = document.querySelector('#search-overview');
  if (!search || search.dataset.exampleReady === 'true') return;
  search.dataset.exampleReady = 'true';
  search.provider = provider;
  const status = document.querySelector('#search-overview-status');
  search.addEventListener('sf-search-navigate', (event) => {
    // El ejemplo se queda en esta página: informa de la elección en lugar de seguirla.
    event.preventDefault();
    if (status) status.textContent = event.detail.action
      ? `Acción seleccionada: ${event.detail.action}.`
      : `Página seleccionada: ${event.detail.href}.`;
  });
};

initialize();
