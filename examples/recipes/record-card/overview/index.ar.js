// تجمع ترويسة السجل مسار الصفحة ورابطًا والإجراءات الأخرى في القائمة. تُعدَّل بطاقة التفاصيل كوحدة واحدة. يظهر سجل التغييرات بجانبها على الشاشة العريضة وأسفلها على الهاتف.
const initialize = async () => {
  await Promise.all(['sf-menu-context', 'sf-button-icon'].map((tag) => customElements.whenDefined(tag)));
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  menu.entries = [
    {id: 'copy', text: 'نسخ العنوان', icon: 'content_copy'},
    {id: 'stop', text: 'إيقاف', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: 'حذف الموقع', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
};

initialize();
