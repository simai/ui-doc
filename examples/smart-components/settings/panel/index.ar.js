// Look — "panel": فلتر يطبق بواسطة زر وقائمة أعمدة تطبق في وقت واحد.
const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const filter = document.querySelector('#settings-panel-filter');
  const columns = document.querySelector('#settings-panel-columns');
  const status = document.querySelector('#settings-panel-status');
  if (!filter || filter.dataset.exampleReady === 'true') return;
  filter.dataset.exampleReady = 'true';
  filter.items = [
    {type: 'group', text: 'الحالة', items: [
      {id: 'sale', type: 'switch', text: 'متاح للبيع', value: true},
      {id: 'out', type: 'switch', text: 'المخزون نفد', value: false},
      {id: 'draft', type: 'switch', text: 'مسوّدة', value: false},
    ]},
    {type: 'group', text: 'السعر', items: [{id: 'price', type: 'range', text: 'حتى الآن', value: 3000, min: 0, max: 5000, step: 100, unit: '₽'}]},
  ];
  columns.items = [
    {type: 'group', text: 'الأعمدة', items: [{id: 'columns', type: 'fields', text: 'الأعمدة', sortable: true, pinnable: true, options: [
      {id: 'title', text: 'الاسم', checked: true, pinned: true},
      {id: 'sku', text: 'SKU رمز المنتج', checked: true},
      {id: 'status', text: 'الحالة', checked: true},
      {id: 'stock', text: 'المخزون', checked: true},
      {id: 'price', text: 'السعر', checked: true},
      {id: 'brand', text: 'الصانع'},
      {id: 'changed', text: 'معدل'},
    ]}]},
    {type: 'group', text: 'طلب الشراء', items: [{id: 'sort', type: 'choice', text: 'أظهر أولاً', value: 'new', options: [{id: 'new', text: 'جديد'}, {id: 'cheap', text: 'أدنى سعر'}, {id: 'name', text: 'بالاسم'}]}]},
  ];
  filter.addEventListener('sf-settings-changed', () => { status.textContent = 'مرشح مطبق.'; });
  columns.addEventListener('sf-settings-changed', () => { status.textContent = 'تم تحديث الأعمدة.'; });
};

initialize();
