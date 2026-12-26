(async () => {
  const ROWS = [
    {id: '1', title: 'شاي بو إر «الشجرة العتيقة», 100 غ', sku: 'PU-0107', status: 'متاح للبيع', stock: '34 قطعة.', price: '890 ر.س.'},
    {id: '2', title: 'أولونغ «الحليب», 50 غ', sku: 'OL-0050', status: 'متاح للبيع', stock: '8 قطعة.', price: '540 ر.س.'},
    {id: '3', title: 'إبريق شاي فخاري, 250 مل', sku: 'TP-0250', status: 'غير متوفر في المخزون', stock: '0', price: '2٬400 ر.س.'},
    {id: '4', title: 'شاي غابا «أليشان», 50 غ', sku: 'GB-0012', status: 'مسودة', stock: '—', price: '1٬150 ر.س.'},
    {id: '5', title: 'الشاي الأبيض «شو مي», 100 غ', sku: 'WH-0100', status: 'متاح للبيع', stock: '61 قطعة.', price: '720 ر.س.'},
  ];
  const COLUMNS = [
    {key: 'title', label: 'الاسم', list: 'title'},
    {key: 'sku', label: 'رمز الصنف', list: 'supporting'},
    {key: 'status', label: 'الحالة', list: 'fact'},
    {key: 'stock', label: 'الكمية المتبقية', list: 'fact'},
    {key: 'price', label: 'السعر', list: 'fact'},
  ];
  const VIEWS = {all: 'جميع المنتجات', drafts: 'مسوداتي', out: 'غير متوفر في المخزون'};
  await Promise.all(['sf-segmented', 'sf-button', 'sf-settings', 'sf-input', 'sf-view-table'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const table = $('#goods');
  const views = $('#views');
  let query = '';
  let view = 'all';

  const rows = () => ROWS.filter((row) => (!query || (row.title + row.sku).toLowerCase().includes(query))
    && (view !== 'drafts' || row.status === 'مسودة') && (view !== 'out' || row.status === 'غير متوفر في المخزون'));
  const show = () => {
    const found = rows();
    table.setAttribute('empty-text', 'لم نعثر على نتائج');
    table.setAttribute('empty-description', 'أزِل أحد الشروط أو عدّل عبارة البحث.');
    table.rows = found;
  };
  table.columns = COLUMNS;
  show();

  // ضع زر طرق العرض المحفوظة بعد التصفية والأعمدة، واجعل «حفظ كطريقة عرض» آخر عنصر في قائمته.
  views.menu = [
    {id: 'all', text: VIEWS.all},
    {id: 'drafts', text: VIEWS.drafts},
    {id: 'out', text: VIEWS.out},
    {kind: 'separator'},
    {id: 'save', text: 'حفظ كطريقة عرض…', icon: 'bookmark_add'},
  ];
  views.addEventListener('sf-button-select', (event) => {
    const id = event.detail?.id;
    if (!VIEWS[id]) return;
    view = id;
    views.setAttribute('text', VIEWS[id]);
    show();
  });
  $('#filter').items = [
    {type: 'group', text: 'الحالة', items: [
      {id: 'st-sale', type: 'switch', text: 'متاح للبيع', value: true},
      {id: 'st-out', type: 'switch', text: 'غير متوفر في المخزون', value: false},
      {id: 'st-draft', type: 'switch', text: 'مسودة', value: false},
    ]},
    {type: 'group', text: 'السعر', items: [{id: 'price', type: 'range', text: 'حتى', value: 3000, min: 0, max: 5000, step: 100, unit: 'ر.س.'}]},
  ];
  $('#columns').items = [
    {type: 'group', text: 'الأعمدة', items: [{id: 'columns', type: 'fields', text: 'الأعمدة', sortable: true, pinnable: true, options: [
      {id: 'title', text: 'الاسم', checked: true, pinned: true},
      {id: 'sku', text: 'رمز الصنف', checked: true},
      {id: 'status', text: 'الحالة', checked: true},
      {id: 'stock', text: 'الكمية المتبقية', checked: true},
      {id: 'price', text: 'السعر', checked: true},
      {id: 'brand', text: 'المصنّع'},
      {id: 'changed', text: 'آخر تعديل'},
    ]}]},
  ];
  $('#search').addEventListener('input', () => {
    query = String($('#search').value ?? '').trim().toLowerCase();
    show();
  });
  $('#layout').addEventListener('sf-button-group-change', (event) => table.setAttribute('layout', event.detail?.value ?? 'table'));
  $('#table-state').addEventListener('sf-button-group-change', (event) => {
    const state = event.detail?.value;
    table.setAttribute('data-state', 'auto');
    $('#filter-button').setAttribute('text', state === 'filtered' ? 'التصفية · 2' : 'التصفية');
    if (state === 'ready') show();
    if (state === 'filtered') table.rows = ROWS.filter((row) => row.status === 'متاح للبيع');
    if (state === 'nothing') {
      table.rows = [];
      table.setAttribute('empty-text', 'لم نعثر على نتائج');
      table.setAttribute('empty-description', 'أزِل أحد الشروط أو عدّل عبارة البحث.');
      table.setAttribute('data-state', 'empty');
    }
    if (state === 'loading') table.setAttribute('data-state', 'loading');
    if (state === 'error') { table.setAttribute('error-text', 'تعذّر تحميل المنتجات'); table.setAttribute('data-state', 'error'); }
  });
})();
