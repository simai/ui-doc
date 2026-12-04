// استخدم الحدث عنوانًا للإشعار، وضع موضوعه في السطر الثاني وشارة «جديد» على الإشعار غير المقروء.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#notes-do');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'a', text: 'طلب جديد 1042', supporting: 'ليلى بلال · 3٬490 ر.س.', icon: 'shopping_bag', badge: {text: 'جديد', tone: 'info'}},
    {id: 'b', text: 'دُفع الطلب 1039', supporting: 'علي سالم · 6٬750 ر.س.', icon: 'payments'},
  ], options: {hasMore: false}});
};

initialize();
