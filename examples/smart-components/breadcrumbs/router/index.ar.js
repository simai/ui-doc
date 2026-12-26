// جهاز توجيه single-page صغير: items مع value ولا href أزرار ، وتعرض الصفحة نفسها القسم.
const sections = {home: 'الرئيسية', catalog: 'الكتالوج', light: 'الإضاءة'};
const router = {
  navigate(value) {
    document.querySelector('#breadcrumbs-router-title').textContent = sections[value] ?? value;
    document.querySelector('#breadcrumbs-router-text').textContent = `القسم «${sections[value] ?? value}» فُتح بواسطة موجّه الصفحة وبقي عنوان المستند كما هو.`;
  },
};

const initialize = async () => {
  await customElements.whenDefined('sf-breadcrumbs');
  const crumbs = document.querySelector('#breadcrumbs-router');
  if (!crumbs || crumbs.dataset.exampleReady === 'true') return;
  crumbs.dataset.exampleReady = 'true';
  crumbs.onItemClick((item) => {
    if (item.href || item.ellipsis) return;
    router.navigate(item.value);
  });
};

initialize();
