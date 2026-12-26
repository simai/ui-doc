// group-by — "day" مجموعات حسب اليوم التقويمي لتاريخ كل صف في المنطقة الزمنية للقارئ؛ يتم احتساب التواريخ هنا من الآن.
const hoursAgo = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-day');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 't1', text: 'عودة المنتج', supporting: 'مساعد: تقديم طلب…', date: hoursAgo(0.5)},
    {id: 't2', text: 'الخطة الفصلية', supporting: 'أنت: سأرسلها لك غداً', date: hoursAgo(26)},
    {id: 't3', text: 'الوصول إلى التقارير', date: hoursAgo(28)},
    {id: 't4', text: 'خطط', date: hoursAgo(24 * 9)},
  ], options: {hasMore: false}});
};

initialize();
