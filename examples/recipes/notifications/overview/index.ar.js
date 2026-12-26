// يفتح الجرس قائمة الإشعارات ويعرض عدد غير المقروء منها. يؤدي فتح صف إلى تعليمه كمقروء، ويطبّق زر «تعليم الكل كمقروء» ذلك على جميع الصفوف. يقتصر مرشّح «غير المقروءة» على ما تبقّى، وتُجمع الصفوف بحسب اليوم.
const now = new Date();
const at = (days, hours, minutes) => {
  const date = new Date(now);
  date.setDate(date.getDate() - days);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};
const notes = [
  {id: 'n1', text: 'طلب جديد 1042', supporting: 'ليلى بلال · 3٬490 ر.س.', icon: 'shopping_bag', date: at(0, 9, 41), unread: true},
  {id: 'n2', text: 'تعذّر إنشاء النسخة الاحتياطية', supporting: 'لا توجد مساحة على القرص', icon: 'error', date: at(0, 4, 0), unread: true},
  {id: 'n3', text: 'تقييم المنتج «الكوب الحراري»', supporting: '5 نجوم · «يحتفظ بالحرارة طوال اليوم»', icon: 'reviews', date: at(1, 18, 12), unread: true},
  {id: 'n4', text: 'دُفع الطلب 1039', supporting: 'علي سالم · 6٬750 ر.س.', icon: 'payments', date: at(1, 11, 30)},
  {id: 'n5', text: 'تم تجديد الشهادة', supporting: 'northwind.example حتى 14 ديسمبر', icon: 'verified', date: at(3, 10, 0)},
];

const initialize = async () => {
  await Promise.all(['sf-list', 'sf-popover', 'sf-segmented', 'sf-button-icon'].map((tag) => customElements.whenDefined(tag)));
  const root = document.querySelector('#notify-root');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  const list = document.querySelector('#notify-list');
  const bell = document.querySelector('#notify-bell');
  const filter = document.querySelector('#notify-filter');
  const readAll = document.querySelector('#notify-read-all');
  let shown = 'all';

  const render = () => {
    const unread = notes.filter((note) => note.unread).length;
    const rows = notes
      .filter((note) => shown === 'all' || note.unread)
      .map(({unread: isUnread, ...note}) => ({...note, badge: isUnread ? {text: 'جديد', tone: 'info'} : undefined}));
    list.setItems({items: rows, options: {hasMore: false}});
    bell.setAttribute('badge-count', String(unread));
    bell.setAttribute('badge-label', unread ? `${unread} غير مقروءة` : '');
    filter.items = [{value: 'all', label: 'الكل'}, {value: 'unread', label: 'غير المقروءة', count: unread}];
    filter.value = shown;
    readAll.toggleAttribute('disabled', !unread);
  };

  list.addEventListener('sf-list-open', (event) => {
    const note = notes.find((entry) => entry.id === event.detail.id);
    if (note) note.unread = false;
    render();
  });
  readAll.addEventListener('click', () => {
    notes.forEach((note) => { note.unread = false; });
    render();
    docara.example.log('read-all', {});
  });
  filter.addEventListener('change', (event) => {
    shown = event.detail.value;
    render();
  });

  render();
};

initialize();
