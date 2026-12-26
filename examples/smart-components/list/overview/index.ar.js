// تمتلك القائمة التخطيط فقط: الصفحة تعطي الصفوف، وتكتب مرة أخرى الصف المفتوح وتقوم بما يطلبه الإجراء. المثال log يعرض الأحداث.
const letters = [
  {id: 'l1', text: 'دعوة الويبينار', supporting: 'معدل 27 تشرين الأول/أكتوبر', icon: 'mail'},
  {id: 'l2', text: 'أخبار نوفمبر', supporting: 'مسوّدة', icon: 'mail'},
  {id: 'l3', text: 'فاتورة أكتوبر', supporting: 'أُرسل 3 210 المستلمون', icon: 'mail'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-overview');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'copy', text: 'نسخ', icon: 'content_copy'},
    {id: 'delete', text: 'حذف', icon: 'delete', destructive: true},
  ];
  list.setItems({items: letters, options: {hasMore: false}});
  list.selected = 'l2';
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
  list.addEventListener('sf-list-apply', (event) => {
    const [id] = event.detail.ids;
    if (event.detail.action === 'delete') list.detach(id);
  });
};

initialize();
