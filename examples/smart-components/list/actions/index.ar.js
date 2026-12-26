// قائمة واحدة من إجراءات الصف للقائمة بأكملها ؛ تزيل الصفحة صفًا محذوفًا.
const initializeActionsExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-actions');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'download', text: 'تنزيل', icon: 'download'},
    {id: 'share', text: 'حصة', icon: 'share'},
    {id: 'delete', text: 'حذف', icon: 'delete', destructive: true},
  ];
  list.setItems({items: [
    {id: 'f1', text: 'قائمة الأسعار.xlsx', supporting: '48 كيلوبايت', icon: 'description'},
    {id: 'f2', text: 'اتفاق الإمداد.pdf', supporting: '1,2 ميغابايت', icon: 'description'},
    {id: 'f3', text: 'صورة المستودع.jpg', supporting: '3,4 ميغابايت', icon: 'image'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action === 'delete') event.detail.ids.forEach((id) => list.detach(id));
  });
};

initializeActionsExample();
