(async () => {
  const MENU = [
    {id: 'dash', label: 'Vue d’ensemble', icon: 'dashboard', href: '#dash'},
    {id: 'news', label: 'Actualités', icon: 'newspaper', href: '#news', current: true},
    {id: 'pages', label: 'Pages', icon: 'description', href: '#pages'},
    {id: 'shop', label: 'Boutique', icon: 'storefront', href: '#shop'},
    {id: 'files', label: 'Fichiers', icon: 'folder', href: '#files'},
    {id: 'users', label: 'Utilisateurs', icon: 'group', href: '#users'},
  ];
  const ROWS = [
    {id: '1', icon: 'newspaper', text: 'Soldes d’automne : jusqu’à 30 %', supporting: 'Publié · 14 novembre · Anna Kotova'},
    {id: '2', icon: 'newspaper', text: 'Nouveaux thés oolong du Fujian', supporting: 'Brouillon · 13 novembre · Sergueï Ivanov'},
    {id: '3', icon: 'newspaper', text: 'Horaires des jours fériés', supporting: 'Publié · 10 novembre · Anna Kotova'},
    {id: '4', icon: 'newspaper', text: 'Comment préparer un thé pu-erh', supporting: 'Publié · 2 novembre · Irina Kotova'},
  ];
  const TILES = [['24', 'publié'], ['3', 'brouillon'], ['1 240', 'Aperçus hebdomadaires']];
  await Promise.all(['sf-menu', 'sf-list', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const menu = $('#admin-menu');
  const tiles = $('#tiles');
  const place = $('#list-place');
  const list = $('#news');
  const refresh = $('#refresh');
  let timer = 0;

  // Le serveur fournit le menu au premier affichage, sans squelette de chargement.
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
    if (speed === 'error') load(1200, () => { tiles.replaceChildren(); empty('error', 'Impossible de charger les actualités', 'Le serveur n’a pas répondu dans le délai de 30 secondes.'); });
    if (speed === 'empty') load(600, () => { tiles.replaceChildren(); empty('first-use', 'Pas encore de nouvelles', 'Votre premier article apparaîtra sur le site dès que vous le publierez.'); });
  };
  refresh.addEventListener('click', () => load(1500));
  $('#speed').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'fast'));
  show('fast');
})();
