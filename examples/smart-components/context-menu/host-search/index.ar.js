// البحث على جانب المضيف: search.remote يوقف القائمة تصفية صفوفها الخاصة. كل query يأتي كما sf-menu-context-search مع detail.query؛ المضيف يسأل الخادم الخاص به (قائمة وجهاز توقيت هنا) ويكتب ما وجده في الإدخالات. يتم إرسال الصفوف الأولى فقط، كما يفعل الخادم.

const SITES = [
  'example.ru', 'shop.example.ru', 'blog.example.ru', 'docs.example.ru', 'help.example.ru',
  'portal.simai.ru', 'ui.simai.io', 'docara.simai.io', 'effects.simai.io', 'admin.simai.io',
  'kazan.example.ru', 'moscow.example.ru', 'spb.example.ru', 'novosibirsk.example.ru', 'ekb.example.ru',
  'news.example.com', 'store.example.com', 'careers.example.com', 'status.example.com', 'api.example.com',
];
const LIMIT = 6;

// خادم المضيف: الصفوف التي تحتوي على query، بعد انتظار قصير.
const findSites = (query) => new Promise((resolve) => {
  const text = query.trim().toLowerCase();
  const found = SITES.filter((site) => site.includes(text));
  setTimeout(() => resolve({total: found.length, sites: found.slice(0, LIMIT)}), 300);
});

// مع عدم العثور على شيء لا يعطي المضيف أي صفوف: تبقى القائمة مفتوحة في حقلها وتظهر search.empty الخاصة بها.
const rows = ({total, sites}, current) => [
  ...sites.map((site) => ({id: site, text: site, initials: site.slice(0, 2).toUpperCase(), kind: 'radio', checked: site === current})),
  ...(total > sites.length ? [{type: 'note', text: `عرض ${sites.length} من ${total}; صقل بحثك`}] : []),
];

const initialize = async () => {
  await customElements.whenDefined('sf-menu-context');
  const demo = document.querySelector('[data-context-menu-demo="host-search"]');
  if (!demo || demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const label = demo.querySelector('[data-menu-site]');
  const menu = demo.querySelector('sf-menu-context');
  let current = 'example.ru';
  let asked = 0;
  let last = await findSites('');

  menu.search = {placeholder: 'ابحث عن موقع', empty: 'لا توجد نتائج', remote: true};
  menu.entries = rows(last, current);

  menu.addEventListener('sf-menu-context-search', async (event) => {
    const query = event.detail.query;
    const ticket = ++asked;
    docara.example.log('sf-menu-context-search', {query});
    const answer = await findSites(query);
    if (ticket !== asked) return; // a newer query came while this one was asked
    last = answer;
    menu.entries = rows(answer, current);
    docara.example.log('entries', `${answer.sites.length} من ${answer.total}`);
  });
  menu.addEventListener('sf-menu-context-select', (event) => {
    current = event.detail.id;
    label.textContent = `الموقع الإلكتروني: ${current}`;
    menu.entries = rows(last, current);
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
};

initialize();
