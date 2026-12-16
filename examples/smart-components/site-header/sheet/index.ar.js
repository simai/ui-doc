// يتم ملء الورقة عند فتح اللوحة ، وليس مع الصفحة: لا تكلف شجرة الوثائق الطويلة شيئًا حتى يطلبها شخص ما.
const buildDocumentationTree = () => {
  const menu = document.createElement('sf-menu');
  menu.setAttribute('label', 'الوثائق');
  menu.setAttribute('items', JSON.stringify([
    {id: 'start', label: 'ابدأ العمل', href: '#start'},
    {id: 'forms', label: 'نماذج', href: '#forms'},
    {id: 'navigation', label: 'التنقّل', href: '#navigation'},
    {id: 'overlays', label: 'الحوارات واللوحات', href: '#overlays'},
  ]));
  return menu;
};

const initialize = async () => {
  await customElements.whenDefined('sf-header-site');
  const header = document.querySelector('#site-header-sheet');
  const state = document.querySelector('#site-header-sheet-state');
  if (!header || header.dataset.exampleReady === 'true') return;
  header.dataset.exampleReady = 'true';
  let opened = 0;

  header.addEventListener('sf-header-site-opened', () => {
    opened += 1;
    const sheet = header.querySelector('[slot="sheet"]');
    if (!sheet.childElementCount) sheet.replaceChildren(buildDocumentationTree());
    state.textContent = `فُتح باب المناقشة ${opened} مرات. بنيت الشجرة في المرة الأولى التي فتحت فيها اللوحة.`;
  });
};

initialize();
