const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions', 'checkbox']);
  const bar = document.querySelector('#bulk-bar');
  const list = document.querySelector('#bulk-orders');
  let archived = [];

  bar.actions = [
    {id: 'paid', text: 'مارك كما دفعت', icon: 'payments', 'done-text': 'مُعلّم'},
    {id: 'export', text: 'تصدير', icon: 'download', 'done-text': 'تصديرها'},
    {id: 'archive', text: 'نقل إلى الأرشيف', icon: 'archive', undo: true},
    {id: 'delete', text: 'حذف', icon: 'delete', status: 'danger', 'done-text': 'حذفت'},
  ];

  // القائمة تملك الاختيار: تكتب count على كل change.
  const boxes = () => [...list.querySelectorAll('sf-checkbox')];
  const selected = () => boxes().filter((box) => box.checked);
  const update = () => {
    bar.count = selected().length;
    bar.pageCount = boxes().length;
  };
  list.addEventListener('change', update);

  // يسأل الشريط (ويسأل مرة أخرى قبل إجراء خطير) ؛ القائمة تقوم بالعمل.
  bar.addEventListener('sf-bulk-actions-action', (event) => {
    const {id} = event.detail;
    const rows = selected().map((box) => box.closest('li'));
    if (id === 'archive') archived = rows;
    if (id === 'archive' || id === 'delete') rows.forEach((row) => row.remove());
    else selected().forEach((box) => { box.checked = false; });
    bar.result({id, ok: rows.length, failed: []});
    update();
  });

  // —  في إشعار إجراء عكسي: القائمة تعيد الصفوف إلى الوراء.
  bar.addEventListener('sf-bulk-actions-undo', () => {
    archived.forEach((row) => { row.querySelector('sf-checkbox').checked = false; });
    const order = (row) => Number(row.querySelector('sf-checkbox').dataset.id);
    list.append(...[...list.children, ...archived].sort((a, b) => order(a) - order(b)));
    archived = [];
    update();
  });

  // —  و Escape: القائمة تسقط اختيارها.
  bar.addEventListener('sf-bulk-actions-clear', () => {
    boxes().forEach((box) => { box.checked = false; });
    update();
  });
};

start();
