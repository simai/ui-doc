(async () => {
  const MENU = [
    {id: 'dash', label: 'نظرة عامة', icon: 'dashboard', href: '#dash'},
    {id: 'news', label: 'الأخبار', icon: 'newspaper', href: '#news', current: true},
    {id: 'pages', label: 'الصفحات', icon: 'description', href: '#pages'},
    {id: 'shop', label: 'المتجر', icon: 'storefront', href: '#shop'},
    {id: 'files', label: 'الملفات', icon: 'folder', href: '#files'},
    {id: 'users', label: 'المستخدمون', icon: 'group', href: '#users'},
  ];
  const ROWS = [
    {id: '1', icon: 'newspaper', text: 'تخفيضات الخريف: خصم يصل إلى 30 %', supporting: 'منشور · 14 نوفمبر · ليلى منصور'},
    {id: '2', icon: 'newspaper', text: 'شاي أولونغ جديد من فوجيان', supporting: 'مسودة · 13 نوفمبر · سامي حسن'},
    {id: '3', icon: 'newspaper', text: 'ساعات العمل خلال العطلات', supporting: 'منشور · 10 نوفمبر · ليلى منصور'},
    {id: '4', icon: 'newspaper', text: 'طريقة تحضير شاي بو إر', supporting: 'منشور · 2 نوفمبر · مريم منصور'},
  ];
  const TILES = [['24', 'منشور'], ['3', 'مسودات'], ['1 240', 'مشاهدة خلال الأسبوع']];
  await Promise.all(['sf-menu', 'sf-list', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const menu = $('#admin-menu');
  const tiles = $('#tiles');
  const place = $('#list-place');
  const list = $('#news');
  const refresh = $('#refresh');
  let timer = 0;

  // يرسل الخادم القائمة في الإطار الأول، دون هيكل تحميل مؤقت.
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
    if (speed === 'error') load(1200, () => { tiles.replaceChildren(); empty('error', 'تعذّر تحميل الأخبار', 'لم يستجب الخادم خلال 30 ثانية.'); });
    if (speed === 'empty') load(600, () => { tiles.replaceChildren(); empty('first-use', 'لا توجد أخبار بعد', 'سيظهر أول خبر في الموقع فور نشره.'); });
  };
  refresh.addEventListener('click', () => load(1500));
  $('#speed').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'fast'));
  show('fast');
})();
