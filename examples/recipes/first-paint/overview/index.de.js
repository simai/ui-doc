(async () => {
  const MENU = [
    {id: 'dash', label: 'Übersicht', icon: 'dashboard', href: '#dash'},
    {id: 'news', label: 'Neuigkeiten', icon: 'newspaper', href: '#news', current: true},
    {id: 'pages', label: 'Seiten', icon: 'description', href: '#pages'},
    {id: 'shop', label: 'Shop', icon: 'storefront', href: '#shop'},
    {id: 'files', label: 'Dateien', icon: 'folder', href: '#files'},
    {id: 'users', label: 'Nutzer', icon: 'group', href: '#users'},
  ];
  const ROWS = [
    {id: '1', icon: 'newspaper', text: 'Herbstangebote: bis zu 30 % Rabatt', supporting: 'Veröffentlicht · 14. November · Anna Körner'},
    {id: '2', icon: 'newspaper', text: 'Neue Oolongs aus Fujian', supporting: 'Entwurf · 13. November · Simon Fischer'},
    {id: '3', icon: 'newspaper', text: 'Öffnungszeiten an Feiertagen', supporting: 'Veröffentlicht · 10. November · Anna Körner'},
    {id: '4', icon: 'newspaper', text: 'Pu-Erh richtig aufbrühen', supporting: 'Veröffentlicht · 2. November · Iris Körner'},
  ];
  const TILES = [['24', 'veröffentlicht'], ['3', 'Entwürfe'], ['1.240', 'Aufrufe diese Woche']];
  await Promise.all(['sf-menu', 'sf-list', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const menu = $('#admin-menu');
  const tiles = $('#tiles');
  const place = $('#list-place');
  const list = $('#news');
  const refresh = $('#refresh');
  let timer = 0;

  // Der Server rendert das Menü für die erste Ansicht. Es braucht keinen Platzhalter.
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
    if (speed === 'error') load(1200, () => { tiles.replaceChildren(); empty('error', 'Neuigkeiten konnten nicht geladen werden', 'Der Server hat innerhalb von 30 Sekunden nicht geantwortet.'); });
    if (speed === 'empty') load(600, () => { tiles.replaceChildren(); empty('first-use', 'Noch keine Neuigkeiten', 'Der erste Beitrag erscheint nach der Veröffentlichung auf der Website.'); });
  };
  refresh.addEventListener('click', () => load(1500));
  $('#speed').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'fast'));
  show('fast');
})();
