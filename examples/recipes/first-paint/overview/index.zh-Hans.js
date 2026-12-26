(async () => {
  const MENU = [
    {id: 'dash', label: '概览', icon: 'dashboard', href: '#dash'},
    {id: 'news', label: '新闻', icon: 'newspaper', href: '#news', current: true},
    {id: 'pages', label: '页面', icon: 'description', href: '#pages'},
    {id: 'shop', label: '商店', icon: 'storefront', href: '#shop'},
    {id: 'files', label: '文件', icon: 'folder', href: '#files'},
    {id: 'users', label: '用户', icon: 'group', href: '#users'},
  ];
  const ROWS = [
    {id: '1', icon: 'newspaper', text: '秋季促销，低至七折', supporting: '已发布 · 11 月 14 日 · 林安'},
    {id: '2', icon: 'newspaper', text: '福建乌龙茶新品上市', supporting: '草稿 · 11 月 13 日 · 陈明'},
    {id: '3', icon: 'newspaper', text: '假期营业时间', supporting: '已发布 · 11 月 10 日 · 林安'},
    {id: '4', icon: 'newspaper', text: '普洱茶冲泡指南', supporting: '已发布 · 11 月 2 日 · 林悦'},
  ];
  const TILES = [['24', '条已发布'], ['3', '篇草稿'], ['1,240', '本周浏览量']];
  await Promise.all(['sf-menu', 'sf-list', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const menu = $('#admin-menu');
  const tiles = $('#tiles');
  const place = $('#list-place');
  const list = $('#news');
  const refresh = $('#refresh');
  let timer = 0;

  // 菜单由服务器输出，首屏直接显示，无需用骨架屏代替。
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
    if (speed === 'error') load(1200, () => { tiles.replaceChildren(); empty('error', '新闻加载失败', '服务器在 30 秒内未响应。'); });
    if (speed === 'empty') load(600, () => { tiles.replaceChildren(); empty('first-use', '暂无新闻', '第一条新闻发布后即可在网站上看到。'); });
  };
  refresh.addEventListener('click', () => load(1500));
  $('#speed').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'fast'));
  show('fast');
})();
