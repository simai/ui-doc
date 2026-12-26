(async () => {
  const MENU = [
    {id: 'dash', label: 'Panoramica', icon: 'dashboard', href: '#dash'},
    {id: 'news', label: 'Novità', icon: 'newspaper', href: '#news', current: true},
    {id: 'pages', label: 'Pagine', icon: 'description', href: '#pages'},
    {id: 'shop', label: 'Negozio', icon: 'storefront', href: '#shop'},
    {id: 'files', label: 'File', icon: 'folder', href: '#files'},
    {id: 'users', label: 'Utenti', icon: 'group', href: '#users'},
  ];
  const ROWS = [
    {id: '1', icon: 'newspaper', text: 'Vendita in autunno: risparmia fino al 30%', supporting: 'Pubblicato · 14 novembre · Anna Conti'},
    {id: '2', icon: 'newspaper', text: 'Nuovi Oolong dal Fujian', supporting: 'Progetto · 13 novembre · Sergej Ivanov'},
    {id: '3', icon: 'newspaper', text: 'Orari di apertura delle vacanze', supporting: 'Pubblicato · 10 novembre · Anna Conti'},
    {id: '4', icon: 'newspaper', text: 'Come preparare il pu-erh', supporting: 'Pubblicato · 2 novembre · Irene Conti'},
  ];
  const TILES = [['24', 'pubblicato'], ['3', 'bozze'], ['1,240', 'Visite questa settimana']];
  await Promise.all(['sf-menu', 'sf-list', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const menu = $('#admin-menu');
  const tiles = $('#tiles');
  const place = $('#list-place');
  const list = $('#news');
  const refresh = $('#refresh');
  let timer = 0;

  // Il server rende il menu già nel primo frame: non serve un segnaposto.
  menu.items = MENU;
  menu.addEventListener('sf-menu-navigate', (event) => event.preventDefault());

  const skeletonTiles = () => {
    tiles.setAttribute('aria-busy', 'true');
    tiles.innerHTML = TILES.map(() => '<sf-skeleton kind="rounded" width="100%" height="var(--sf-e1)" aria-hidden="true"></sf-skeleton>').join('');
  };
  const realTiles = () => {
    tiles.removeAttribute('aria-busy');
    tiles.innerHTML = TILES.map(([value, label]) => `<div class="news-tile"><span class="text-2 weight-medium">${value}</span><span class="text-1/2 color-on-surface-variant">${label}</span></div>`).join('');
  };
  const firstFrame = () => {
    place.querySelector('sf-empty-state')?.remove();
    list.hidden = false;
    list.items = [];
    list.setAttribute('loading', '');
    skeletonTiles();
  };
  const empty = (kind, heading, text) => {
    list.hidden = true;
    const state = document.createElement('sf-empty-state');
    state.setAttribute('kind', kind);
    state.setAttribute('size', '1/2');
    state.setAttribute('heading', heading);
    state.setAttribute('text', text);
    place.append(state);
  };
  const load = (ms, then) => {
    clearTimeout(timer);
    firstFrame();
    refresh.setAttribute('loading', '');
    timer = setTimeout(() => {
      refresh.removeAttribute('loading');
      list.removeAttribute('loading');
      list.items = ROWS;
      realTiles();
      then?.();
    }, ms);
  };
  const show = (speed) => {
    clearTimeout(timer);
    if (speed === 'first') { firstFrame(); return; }
    if (speed === 'fast') load(300);
    if (speed === 'slow') load(3000);
    if (speed === 'error') load(1200, () => { tiles.replaceChildren(); empty('error', 'Impossibile caricare le notizie', 'Il server non ha risposto entro 30 secondi.'); });
    if (speed === 'empty') load(600, () => { tiles.replaceChildren(); empty('first-use', 'Ancora nessuna notizia', 'Il tuo primo articolo apparirà sul sito non appena lo pubblichi.'); });
  };
  refresh.addEventListener('click', () => load(1500));
  $('#speed').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'fast'));
  show('fast');
})();
