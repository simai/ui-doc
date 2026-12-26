// Suche auf Hostseite. search.remote schaltet den lokalen Filter aus.
// sf-menu-context-search liefert detail.query. Der Host fragt den Server (hier
// Liste und Timer) und schreibt die Treffer in entries.
// Wie beim Server werden nur die ersten Zeilen gesendet.

const SITES = [
  'example.ru', 'shop.example.ru', 'blog.example.ru', 'docs.example.ru', 'help.example.ru',
  'portal.simai.ru', 'ui.simai.io', 'docara.simai.io', 'effects.simai.io', 'admin.simai.io',
  'kazan.example.ru', 'moscow.example.ru', 'spb.example.ru', 'novosibirsk.example.ru', 'ekb.example.ru',
  'news.example.com', 'store.example.com', 'careers.example.com', 'status.example.com', 'api.example.com',
];
const LIMIT = 6;

// Der Server liefert nach kurzer Wartezeit Zeilen, die die Anfrage enthalten.
const findSites = (query) => new Promise((resolve) => {
  const text = query.trim().toLowerCase();
  const found = SITES.filter((site) => site.includes(text));
  setTimeout(() => resolve({total: found.length, sites: found.slice(0, LIMIT)}), 300);
});

// Ohne Treffer liefert der Host keine Zeilen. Das Menü
// bleibt im Suchfeld geöffnet und zeigt sein eigenes search.empty.
const rows = ({total, sites}, current) => [
  ...sites.map((site) => ({id: site, text: site, initials: site.slice(0, 2).toUpperCase(), kind: 'radio', checked: site === current})),
  ...(total > sites.length ? [{type: 'note', text: `Angezeigt ${sites.length} Von ${total}; Richten Sie die Anfrage`}] : []),
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="host-search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-site]');
  const menu = demo.querySelector('sf-menu-context');
  let current = 'example.ru';
  let asked = 0;
  let last = await findSites('');

  menu.search = {placeholder: 'Website finden', empty: 'Nichts gefunden', remote: true};
  menu.entries = rows(last, current);

  menu.addEventListener('sf-menu-context-search', async (event) => {
    const query = event.detail.query;
    const ticket = ++asked;
    docara.example.log('sf-menu-context-search', {query});
    const answer = await findSites(query);
    if (ticket !== asked) return; // a newer query came while this one was asked
    last = answer;
    menu.entries = rows(answer, current);
    docara.example.log('entries', `${answer.sites.length} Von ${answer.total}`);
  });
  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `Website: ${current}`;
    menu.entries = rows(last, current);
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
