(async () => {
  const MENU = [
    {id: 'dash', label: 'Overview', icon: 'dashboard', href: '#dash'},
    {id: 'news', label: 'News', icon: 'newspaper', href: '#news', current: true},
    {id: 'pages', label: 'Pages', icon: 'description', href: '#pages'},
    {id: 'shop', label: 'Store', icon: 'storefront', href: '#shop'},
    {id: 'files', label: 'Files', icon: 'folder', href: '#files'},
    {id: 'users', label: 'Users', icon: 'group', href: '#users'},
  ];
  const ROWS = [
    {id: '1', icon: 'newspaper', text: 'Fall sale: save up to 30%', supporting: 'Published · November 14 · Anna Kotova'},
    {id: '2', icon: 'newspaper', text: 'New oolongs from Fujian', supporting: 'Draft · November 13 · Sergey Ivanov'},
    {id: '3', icon: 'newspaper', text: 'Holiday opening hours', supporting: 'Published · November 10 · Anna Kotova'},
    {id: '4', icon: 'newspaper', text: 'How to brew pu-erh', supporting: 'Published · November 2 · Irina Kotova'},
  ];
  const TILES = [['24', 'published'], ['3', 'drafts'], ['1,240', 'views this week']];
  await Promise.all(['sf-menu', 'sf-list', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const menu = $('#admin-menu');
  const tiles = $('#tiles');
  const place = $('#list-place');
  const list = $('#news');
  const refresh = $('#refresh');
  let timer = 0;

  // The server renders the menu in the first frame, so it needs no skeleton.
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
    if (speed === 'error') load(1200, () => { tiles.replaceChildren(); empty('error', 'Couldn’t load the news', 'The server didn’t respond within 30 seconds.'); });
    if (speed === 'empty') load(600, () => { tiles.replaceChildren(); empty('first-use', 'No news yet', 'Your first article will appear on the site as soon as you publish it.'); });
  };
  refresh.addEventListener('click', () => load(1500));
  $('#speed').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'fast'));
  show('fast');
})();
