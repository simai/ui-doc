// تعرض القائمتان المواقع الثلاثة نفسها. تميّز الأولى الموقع الذي يحتاج إلى انتباه فقط، وتضع الثانية شارة حالة على كل صف.
const rows = [
  {id: 'a', text: 'المتجر', supporting: 'northwind.example', icon: 'storefront'},
  {id: 'b', text: 'مدونة', supporting: 'travel.example', icon: 'article', badge: {text: 'الشهادة', tone: 'warning'}},
  {id: 'c', text: 'بطاقة تعريف', supporting: 'simai.example', icon: 'language'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const good = document.querySelector('#rows-do');
  const bad = document.querySelector('#rows-dont');
  if (!good || good.dataset.exampleReady === 'true') return;
  good.dataset.exampleReady = 'true';
  good.setItems({items: rows, options: {hasMore: false}});
  bad.setItems({items: rows.map((row) => ({...row, badge: row.badge ?? {text: 'يعمل', tone: 'success'}})), options: {hasMore: false}});
};

initialize();
