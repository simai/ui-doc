const SHOP = [
  {id: 'catalog', label: 'الكتالوج', href: '#catalog', children: [
    {id: 'pumps', label: 'مضخات', href: '#pumps'},
    {id: 'filters', label: 'فلاتر المياه', href: '#filters'},
    {id: 'heaters', label: 'سخانات المياه', href: '#heaters'}]},
  {id: 'delivery', label: 'التوصيل', href: '#delivery'},
  {id: 'service', label: 'الخدمة', href: '#service'},
  {id: 'about', label: 'عن الشركة', href: '#about'},
  {id: 'contacts', label: 'اتصل بنا', href: '#contacts'}];
const FOUND = [
  {id: 'g1', group: 'goods', title: 'مضخة أكوابور الغاطسة-40', path: 'الكتالوج › مضخات', href: '#g1', icon: 'water_pump'},
  {id: 'g2', group: 'goods', title: 'مضخة أكوابور السطحية-25', path: 'الكتالوج › مضخات', href: '#g2', icon: 'water_pump'},
  {id: 'a1', group: 'pages', title: 'اختيار مضخة للبئر', path: 'المقالات', href: '#a1', icon: 'article'}];
Promise.all(['sf-menu', 'sf-header-site', 'sf-search'].map((t) => customElements.whenDefined(t))).then(() => {
  const menu = document.getElementById('shop-menu');
  const search = document.getElementById('shop-search');
  menu.setAttribute('items', JSON.stringify(SHOP));
  menu.addEventListener('sf-menu-navigate', (event) => { event.preventDefault(); menu.setAttribute('current', event.detail.id); });
  search.provider = (query) => new Promise((resolve, reject) => setTimeout(() => {
    if (document.getElementById('search-fail').checked) { reject(new Error('البحث غير متاح')); return; }
    const q = String(query || '').toLowerCase();
    resolve({groups: [{id: 'goods', label: 'المنتجات'}, {id: 'pages', label: 'المقالات'}],
      items: q ? FOUND.filter((i) => (i.title + i.path).toLowerCase().includes(q)) : [],
      popular: ['مضخة بئر', 'فلتر للمغسلة']});
  }, 250));
  search.addEventListener('sf-search-navigate', (event) => event.preventDefault());
  document.getElementById('search-open').addEventListener('click', () => search.open());
});
