// La pagina gestisce i dati e l’elenco gestisce le righe. Ricerca e filtro «Tutti / Con problemi»
// agiscono sullo stesso array. Senza risultati l’elenco offre un’azione per tornare a tutti i record.
// La riga apre il record; gli altri comandi sono in «Altre azioni» (⋯). Per eliminare segui la
// relativa ricetta. Il registro mostra gli eventi ricevuti dalla pagina.
const sites = [
  {id: 's1', text: 'Negozio Vento del Nord', supporting: 'nord-wind.example · Negozio', icon: 'storefront', state: 'on'},
  {id: 's2', text: 'Sito web della società', supporting: 'simai.example · Sito aziendale', icon: 'language', state: 'on'},
  {id: 's3', text: 'Blog di viaggio', supporting: 'viaggio-notes.example · Blog', icon: 'article', state: 'on', badge: {text: 'Certificato', tone: 'warning'}},
  {id: 's4', text: 'Landing page di vendita primavera', supporting: 'spring.north-wind.example · Pagina di atterraggio', icon: 'campaign', state: 'off', badge: {text: 'Fermato', tone: 'neutral'}},
  {id: 's5', text: 'Documentazione API', supporting: 'docs.simai.esempio · Documentazione', icon: 'menu_book', state: 'on'},
  {id: 's6', text: 'Portale partner', supporting: 'partners.simai.esempio · Portale', icon: 'handshake', state: 'on', badge: {text: 'Nessun backup', tone: 'error'}},
  {id: 's7', text: 'Archivio notizie 2024', supporting: 'Notizie 2024.simai.example · Blog', icon: 'article', state: 'off', badge: {text: 'Fermato', tone: 'neutral'}},
  {id: 's8', text: 'Scuola di codificazione', supporting: 'codice-school.example · Corsi', icon: 'school', state: 'on'},
  {id: 's9', text: 'Garden Street Caffè', supporting: 'gardenstreet.example · Sito aziendale', icon: 'local_cafe', state: 'on'},
];

// Nel primo rendering l’elenco sposta lo stato vuoto assegnato allo slot. Attendi qualche frame prima
// di accedervi.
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
    // Un sito già arrestato non può essere arrestato di nuovo: la riga limita il menu di conseguenza.
    list.setItems({items: items.map((site) => (site.state === 'off' ? {...site, actions: ['visit', 'copy']} : site)), options: {hasMore: false}});
  };

  list.actions = [
    {id: 'visit', text: 'Apri sito', icon: 'open_in_new'},
    {id: 'copy', text: 'Copia dominio', icon: 'content_copy'},
    {id: 'stop', text: 'Ferma', icon: 'pause_circle'},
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
  empty.actions = [{id: 'reset', text: 'Mostra tutti', appearance: 'outline'}];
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
    site.badge = {text: 'Fermato', tone: 'neutral'};
    render();
  });

  render();
};

initialize();
