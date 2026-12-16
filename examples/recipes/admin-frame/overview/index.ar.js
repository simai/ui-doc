const MENU = [
  {group: true, label: 'الموقع', items: [
    {id: 'pages', label: 'الصفحات', href: '#pages', icon: 'description'},
    {id: 'catalog', label: 'الكتالوج', icon: 'category', children: [
      {id: 'goods', label: 'المنتجات', href: '#goods'},
      {id: 'filters', label: 'فلاتر المياه', href: '#filters'},
      {id: 'sections', label: 'الأقسام', href: '#sections'}]},
    {id: 'orders', label: 'الطلبات', href: '#orders', icon: 'shopping_bag', count: 12},
    {id: 'forms', label: 'النماذج', href: '#forms', icon: 'list_alt'}]},
  {group: true, label: 'الإدارة', items: [
    {id: 'users', label: 'المستخدمون', href: '#users', icon: 'group'},
    {id: 'look', label: 'التصميم البصري', href: '#look', icon: 'palette'},
    {id: 'domains', label: 'النطاقات', href: '#domains', icon: 'language'},
    {id: 'backups', label: 'النسخ الاحتياطية', href: '#backups', icon: 'backup'}]}];
const PAGES = [
  {id: 'p1', text: 'الصفحة الرئيسية', supporting: '/ · عُدّلت اليوم', icon: 'home'},
  {id: 'p2', text: 'مضخات للحدائق', supporting: '/catalog/nasosy · مسودة', icon: 'description'},
  {id: 'p3', text: 'التوصيل والدفع', supporting: '/delivery · آخر تعديل 12 نوفمبر', icon: 'description'},
  {id: 'p4', text: 'اتصل بنا', supporting: '/contacts · آخر تعديل 3 نوفمبر', icon: 'description'}];
Promise.all(['sf-menu', 'sf-list', 'sf-drawer', 'sf-header-page'].map((t) => customElements.whenDefined(t))).then(() => {
  const menus = document.querySelectorAll('sf-menu[data-menu="admin"]');
  const drawer = document.getElementById('frame-drawer');
  menus.forEach((menu) => menu.setAttribute('items', JSON.stringify(MENU)));
  document.getElementById('frame-pages').items = PAGES;
  document.getElementById('frame-toggle').addEventListener('click', () => drawer.toggle());
  document.addEventListener('sf-menu-navigate', (event) => {
    event.preventDefault();
    menus.forEach((menu) => menu.setAttribute('current', event.detail.id));
    if (event.detail.label) document.getElementById('frame-head').setAttribute('heading', event.detail.label);
    if (drawer.hasAttribute('open')) drawer.close();
  });
});
