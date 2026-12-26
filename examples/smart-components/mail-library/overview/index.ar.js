// يمرّر التطبيق أوصاف الكتل، وتبلّغه المكتبة بما يختاره المستخدم.
const library = document.getElementById('mail-library-overview');
const status = document.getElementById('mail-library-overview-status');
const header = {family: 'header', title: 'الترويسة', current: 'header-logo', items: [
  {type: 'header-logo', title: 'شعار', purpose: 'شعار في الوسط', icon: 'image'},
  {type: 'header-band', title: 'شريط', purpose: 'شريط ملوّن يحمل الشعار', icon: 'view_carousel'},
]};
library.groups = [{id: 'basics', title: 'الأساسيات'}, {id: 'commerce', title: 'المنتجات'}];
library.items = [
  {type: 'heading', title: 'عنوان', purpose: 'الفكرة الرئيسية للرسالة', icon: 'title', group: 'basics'},
  {type: 'text', title: 'نص', purpose: 'فقرة أو فقرتان', icon: 'notes', group: 'basics'},
  {type: 'price', title: 'السعر', purpose: 'السعر الحالي والسعر السابق', icon: 'sell', group: 'commerce'},
];
library.places = [header];
library.addEventListener('sf-mail-library-add', (event) => {
  status.textContent = `أُضيفت الكتلة: ${event.detail.type}`;
});
library.addEventListener('sf-mail-library-replace', (event) => {
  library.places = [{...header, current: event.detail.type}];
  status.textContent = `الترويسة: ${event.detail.type}`;
});
