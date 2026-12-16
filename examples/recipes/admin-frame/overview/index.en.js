const MENU = [
  {group: true, label: 'Website', items: [
    {id: 'pages', label: 'Pages', href: '#pages', icon: 'description'},
    {id: 'catalog', label: 'Catalog', icon: 'category', children: [
      {id: 'goods', label: 'Products', href: '#goods'},
      {id: 'filters', label: 'Water filters', href: '#filters'},
      {id: 'sections', label: 'Sections', href: '#sections'}]},
    {id: 'orders', label: 'Orders', href: '#orders', icon: 'shopping_bag', count: 12},
    {id: 'forms', label: 'Forms', href: '#forms', icon: 'list_alt'}]},
  {group: true, label: 'Management', items: [
    {id: 'users', label: 'Users', href: '#users', icon: 'group'},
    {id: 'look', label: 'Appearance', href: '#look', icon: 'palette'},
    {id: 'domains', label: 'Domains', href: '#domains', icon: 'language'},
    {id: 'backups', label: 'Backups', href: '#backups', icon: 'backup'}]}];
const PAGES = [
  {id: 'p1', text: 'Home', supporting: '/ · updated today', icon: 'home'},
  {id: 'p2', text: 'Garden pumps', supporting: '/catalog/nasosy · draft', icon: 'description'},
  {id: 'p3', text: 'Shipping and payment', supporting: '/delivery · updated November 12', icon: 'description'},
  {id: 'p4', text: 'Contact', supporting: '/contacts · updated November 3', icon: 'description'}];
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
