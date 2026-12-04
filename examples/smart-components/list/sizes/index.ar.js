// نفس الصفوف على الخطوات الثلاث من سلم الحجم.
const rows = [
  {id: 's1', text: 'دعوة البريد الإلكتروني', supporting: 'قالب', icon: 'mail'},
  {id: 's2', text: 'الفاتورة:', supporting: 'قالب', icon: 'receipt'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  for (const list of document.querySelectorAll('[data-list-sizes-example]')) {
    if (list.dataset.exampleReady === 'true') continue;
    list.dataset.exampleReady = 'true';
    list.setItems({items: rows, options: {hasMore: false}});
  }
};

initialize();
