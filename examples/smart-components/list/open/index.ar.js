// تقرر الصفحة الصف المفتوح: تكتب الهوية المفتوحة مرة أخرى.
const initializeOpenExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-open');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'm1', text: 'الطلب № 1042 المدفوع', supporting: 'اليوم, 9:40', icon: 'mail'},
    {id: 'm2', text: 'استعراض الإنجاز', supporting: 'أمس', icon: 'mail'},
    {id: 'm3', text: 'العودة لأجل النظام № 1017', supporting: '12 تشرين الثاني/نوفمبر', icon: 'mail'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
};

initializeOpenExample();
