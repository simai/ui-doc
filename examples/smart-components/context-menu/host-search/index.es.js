// Buscar en el lado del host: search.remote detiene el menú filtrando sus propias filas. sf-menu-context-search con detail.query; el host pregunta a su servidor (una lista y un temporizador aquí) y escribe lo que encontró en las entradas. Sólo las primeras filas se envían, como un servidor lo haría.

const SITES = [
  'example.com', 'shop.example.com', 'blog.example.com', 'docs.example.com', 'help.example.com',
  'portal.simai.io', 'ui.simai.io', 'docara.simai.io', 'effects.simai.io', 'admin.simai.io',
  'kazan.example.com', 'moscow.example.com', 'spb.example.com', 'novosibirsk.example.com', 'ekb.example.com',
  'news.example.com', 'store.example.com', 'careers.example.com', 'status.example.com', 'api.example.com',
];
const LIMIT = 6;

// Servidor del host: filas que contienen la consulta, después de una espera corta.
const findSites = (query) => new Promise((resolve) => {
  const text = query.trim().toLowerCase();
  const found = SITES.filter((site) => site.includes(text));
  setTimeout(() => resolve({total: found.length, sites: found.slice(0, LIMIT)}), 300);
});

// Con nada encontrado el host no da filas: el menú permanece abierto en su campo y muestra su propia búsqueda.vacty.
const rows = ({total, sites}, current) => [
  ...sites.map((site) => ({id: site, text: site, initials: site.slice(0, 2).toUpperCase(), kind: 'radio', checked: site === current})),
  ...(total > sites.length ? [{type: 'note', text: `Mostrados ${sites.length} de ${total}; Aclare el pedido`}] : []),
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="host-search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-site]');
  const menu = demo.querySelector('sf-menu-context');
  let current = 'example.com';
  let asked = 0;
  let last = await findSites('');

  menu.search = {placeholder: 'Encontrar sitio', empty: 'No se encontró nada', remote: true};
  menu.entries = rows(last, current);

  menu.addEventListener('sf-menu-context-search', async (event) => {
    const query = event.detail.query;
    const ticket = ++asked;
    docara.example.log('sf-menu-context-search', {query});
    const answer = await findSites(query);
    if (ticket !== asked) return; // a newer query came while this one was asked
    last = answer;
    menu.entries = rows(answer, current);
    docara.example.log('entries', `${answer.sites.length} de ${answer.total}`);
  });
  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `Sitio: ${current}`;
    menu.entries = rows(last, current);
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
