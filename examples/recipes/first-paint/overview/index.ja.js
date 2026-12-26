(async () => {
  const MENU = [
    {id: 'dash', label: '概要', icon: 'dashboard', href: '#dash'},
    {id: 'news', label: 'ニュース', icon: 'newspaper', href: '#news', current: true},
    {id: 'pages', label: 'ページ', icon: 'description', href: '#pages'},
    {id: 'shop', label: 'ショップ', icon: 'storefront', href: '#shop'},
    {id: 'files', label: 'ファイル', icon: 'folder', href: '#files'},
    {id: 'users', label: 'ユーザー', icon: 'group', href: '#users'},
  ];
  const ROWS = [
    {id: '1', icon: 'newspaper', text: '秋の売り上げ:割引 30 %', supporting: '公開されました · 14 11月 · アンナ・コトー'},
    {id: '2', icon: 'newspaper', text: '福建産の新茶ウーロン', supporting: '下書き · 13 11月 · 佐藤 健'},
    {id: '3', icon: 'newspaper', text: '連休中の営業時間', supporting: '公開されました · 10 11月 · アンナ・コトー'},
    {id: '4', icon: 'newspaper', text: 'プーアル茶のおいしい淹れ方', supporting: '公開されました · 2 11月 · 高橋 由美'},
  ];
  const TILES = [['24', '公開'], ['3', '下書き'], ['1 240', '1週間の視聴']];
  await Promise.all(['sf-menu', 'sf-list', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const menu = $('#admin-menu');
  const tiles = $('#tiles');
  const place = $('#list-place');
  const list = $('#news');
  const refresh = $('#refresh');
  let timer = 0;

  // サーバーがメニューを印刷しています。最初の画像と、スケッチは表示されません。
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
    if (speed === 'error') load(1200, () => { tiles.replaceChildren(); empty('error', 'ニュースをアップロードできなかった。', 'サーバーは答えなかった。 30 秒.'); });
    if (speed === 'empty') load(600, () => { tiles.replaceChildren(); empty('first-use', 'ニュースはまだない。', '最初のニュースは、公開後すぐにサイトに表示されます。.'); });
  };
  refresh.addEventListener('click', () => load(1500));
  $('#speed').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'fast'));
  show('fast');
})();
