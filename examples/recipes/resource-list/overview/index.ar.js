// تدير الصفحة البيانات وتعرض القائمة صفوفها. يرشّح البحث ومحدد الحالة المصفوفة نفسها؛ وعند غياب النتائج تظهر حالة فارغة مع إجراء للعودة. يفتح الصف السجل وتجمع قائمة المزيد إجراءاته.
const sites = [
  {id: 's1', text: 'متجر «نسيم الشمال»', supporting: 'northwind.example · المتجر', icon: 'storefront', state: 'on'},
  {id: 's2', text: 'موقع الشركة', supporting: 'simai.example · بطاقة تعريف', icon: 'language', state: 'on'},
  {id: 's3', text: 'مدونة السفر', supporting: 'travel.example · مدونة', icon: 'article', state: 'on', badge: {text: 'الشهادة', tone: 'warning'}},
  {id: 's4', text: 'صفحة عرض الربيع', supporting: 'spring.northwind.example · صفحة تعريفية', icon: 'campaign', state: 'off', badge: {text: 'متوقف', tone: 'neutral'}},
  {id: 's5', text: 'التوثيق API', supporting: 'docs.simai.example · التوثيق', icon: 'menu_book', state: 'on'},
  {id: 's6', text: 'بوابة الشركاء', supporting: 'partners.simai.example · بوابة', icon: 'handshake', state: 'on', badge: {text: 'لا توجد نسخة احتياطية', tone: 'error'}},
  {id: 's7', text: 'أرشيف الأخبار 2024', supporting: 'news-2024.simai.example · مدونة', icon: 'article', state: 'off', badge: {text: 'متوقف', tone: 'neutral'}},
  {id: 's8', text: 'مدرسة البرمجة', supporting: 'code-school.example · الدورات', icon: 'school', state: 'on'},
  {id: 's9', text: 'مقهى الحديقة', supporting: 'sadovaya.coffee · بطاقة تعريف', icon: 'local_cafe', state: 'on'},
];

// قد ينقل مكوّن القائمة محتوى الحالة الفارغة أثناء الرسم الأول. انتظر عدة إطارات قبل قراءة موضعه.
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
    // يستبعد صف الموقع المتوقف إجراء الإيقاف من قائمته.
    list.setItems({items: items.map((site) => (site.state === 'off' ? {...site, actions: ['visit', 'copy']} : site)), options: {hasMore: false}});
  };

  list.actions = [
    {id: 'visit', text: 'فتح الموقع', icon: 'open_in_new'},
    {id: 'copy', text: 'نسخ النطاق', icon: 'content_copy'},
    {id: 'stop', text: 'إيقاف', icon: 'pause_circle'},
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
  empty.actions = [{id: 'reset', text: 'عرض الكل', appearance: 'outline'}];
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
    site.badge = {text: 'متوقف', tone: 'neutral'};
    render();
  });

  render();
};

initialize();
