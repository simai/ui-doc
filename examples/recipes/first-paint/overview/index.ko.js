(async () => {
  const MENU = [
    {id: 'dash', label: '개요', icon: 'dashboard', href: '#dash'},
    {id: 'news', label: '뉴스', icon: 'newspaper', href: '#news', current: true},
    {id: 'pages', label: '페이지', icon: 'description', href: '#pages'},
    {id: 'shop', label: '상점', icon: 'storefront', href: '#shop'},
    {id: 'files', label: '파일', icon: 'folder', href: '#files'},
    {id: 'users', label: '사용자', icon: 'group', href: '#users'},
  ];
  const ROWS = [
    {id: '1', icon: 'newspaper', text: '가을 할인: 최대 할인율 30 %', supporting: '게시됨 · 11월 14일 · 안나 코토바'},
    {id: '2', icon: 'newspaper', text: '푸젠산 새 우롱차', supporting: '초안 · 11월 13일 · 세르게이 이바노프'},
    {id: '3', icon: 'newspaper', text: '공휴일 영업시간', supporting: '게시됨 · 11월 10일 · 안나 코토바'},
    {id: '4', icon: 'newspaper', text: '보이차 우리는 법', supporting: '게시됨 · 11월 2일 · 이리나 코토바'},
  ];
  const TILES = [['24', '게시됨'], ['3', '초안'], ['1,240', '주간 조회수']];
  await Promise.all(['sf-menu', 'sf-list', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const menu = $('#admin-menu');
  const tiles = $('#tiles');
  const place = $('#list-place');
  const list = $('#news');
  const refresh = $('#refresh');
  let timer = 0;

  // 서버가 메뉴를 렌더링하므로 첫 화면부터 메뉴가 보입니다. 메뉴에는 스켈레톤을 사용하지 않습니다.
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
    if (speed === 'error') load(1200, () => { tiles.replaceChildren(); empty('error', '뉴스를 다운로드할 수 없었다.', '서버가 응답하지 않았다. 30 초.'); });
    if (speed === 'empty') load(600, () => { tiles.replaceChildren(); empty('first-use', '아직 뉴스가 없습니다.', '첫 뉴스를 게시하면 바로 사이트에 표시됩니다.'); });
  };
  refresh.addEventListener('click', () => load(1500));
  $('#speed').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'fast'));
  show('fast');
})();
