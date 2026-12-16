// La página gestiona los datos y el componente de lista gestiona las filas.
// La búsqueda y el selector «Todos / Con incidencias» filtran el mismo conjunto.
// Si no hay resultados, la lista muestra su estado vacío y una acción para volver.
// La fila abre el registro. El menú «⋯» contiene el resto de acciones.
// El registro muestra los eventos recibidos.
const sites = [
  {id: 's1', text: 'Tienda «Viento del Norte»', supporting: 'viento-del-norte.example · Tienda', icon: 'storefront', state: 'on'},
  {id: 's2', text: 'Sitio corporativo', supporting: 'simai.example · Sitio de presentación', icon: 'language', state: 'on'},
  {id: 's3', text: 'Blog de viajes', supporting: 'travel-notes.example · Blog', icon: 'article', state: 'on', badge: {text: 'Certificado', tone: 'warning'}},
  {id: 's4', text: 'Página de la oferta de primavera', supporting: 'spring.viento-del-norte.example · Página de destino', icon: 'campaign', state: 'off', badge: {text: 'Detenido', tone: 'neutral'}},
  {id: 's5', text: 'Documentación API', supporting: 'docs.simai.example · Documentación', icon: 'menu_book', state: 'on'},
  {id: 's6', text: 'Portal de socios', supporting: 'partners.simai.example · Portal', icon: 'handshake', state: 'on', badge: {text: 'Sin copia', tone: 'error'}},
  {id: 's7', text: 'Archivo de noticias 2024', supporting: 'news-2024.simai.example · Blog', icon: 'article', state: 'off', badge: {text: 'Detenido', tone: 'neutral'}},
  {id: 's8', text: 'Escuela de programación', supporting: 'code-school.example · Cursos', icon: 'school', state: 'on'},
  {id: 's9', text: 'Cafetería de la calle Jardín', supporting: 'sadovaya.coffee · Sitio de presentación', icon: 'local_cafe', state: 'on'},
];

// La lista mueve su estado vacío mientras dibuja el primer fotograma.
// Espera a que termine antes de acceder al elemento.
const settled = async (selector) => {
  for (let frame = 0; frame < 30; frame++) {
    const element = document.querySelector(selector);
    if (element) return element;
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  return null;
};

const initialize = async () => {
  await Promise.all(['sf-list', 'sf-input', 'sf-segmented', 'sf-empty-state'].map((tag) => customElements.whenDefined(tag)));
  const list = document.querySelector('#sites');
  const search = document.querySelector('#sites-search');
  const state = document.querySelector('#sites-state');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';

  let query = '';
  let shown = 'all';
  const render = () => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    const items = sites.filter((site) => (shown === 'all' || Boolean(site.badge))
      && words.every((word) => `${site.text} ${site.supporting}`.toLowerCase().includes(word)));
    // Si el sitio ya está detenido, su menú omite la acción de detenerlo.
    list.setItems({items: items.map((site) => (site.state === 'off' ? {...site, actions: ['visit', 'copy']} : site)), options: {hasMore: false}});
  };

  list.actions = [
    {id: 'visit', text: 'Abrir sitio', icon: 'open_in_new'},
    {id: 'copy', text: 'Copiar dominio', icon: 'content_copy'},
    {id: 'stop', text: 'Detener', icon: 'pause_circle'},
  ];

  search.addEventListener('input', () => {
    query = String(search.value ?? '');
    render();
  });
  state.addEventListener('change', (event) => {
    shown = event.detail.value;
    render();
  });
  const empty = await settled('#sites-empty');
  empty.actions = [{id: 'reset', text: 'Mostrar todo', appearance: 'outline'}];
  empty.addEventListener('sf-empty-state-action', () => {
    query = '';
    shown = 'all';
    search.value = '';
    state.value = 'all';
    render();
  });
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action !== 'stop') return;
    const site = sites.find((entry) => entry.id === event.detail.ids[0]);
    if (!site) return;
    site.state = 'off';
    site.badge = {text: 'Detenido', tone: 'neutral'};
    render();
  });

  render();
};

initialize();
