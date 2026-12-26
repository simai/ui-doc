const MENU = [
  {group: true, label: 'Website', items: [
    {id: 'pages', label: 'Seiten', href: '#pages', icon: 'description'},
    {id: 'catalog', label: 'Katalog', icon: 'category', children: [
      {id: 'goods', label: 'Produkte', href: '#goods'},
      {id: 'filters', label: 'Wasserfilter', href: '#filters'},
      {id: 'sections', label: 'Bereiche', href: '#sections'}]},
    {id: 'orders', label: 'Bestellungen', href: '#orders', icon: 'shopping_bag', count: 12},
    {id: 'forms', label: 'Formulare', href: '#forms', icon: 'list_alt'}]},
  {group: true, label: 'Verwaltung', items: [
    {id: 'users', label: 'Nutzer', href: '#users', icon: 'group'},
    {id: 'look', label: 'Gestaltung', href: '#look', icon: 'palette'},
    {id: 'domains', label: 'Domains', href: '#domains', icon: 'language'},
    {id: 'backups', label: 'Sicherungen', href: '#backups', icon: 'backup'}]}];
const PAGES = [
  {id: 'p1', text: 'Startseite', supporting: '/ · heute geändert', icon: 'home'},
  {id: 'p2', text: 'Pumpen für den Garten', supporting: '/catalog/pumpen · Entwurf', icon: 'description'},
  {id: 'p3', text: 'Versand und Zahlung', supporting: '/delivery · am 12. November geändert', icon: 'description'},
  {id: 'p4', text: 'Kontakt', supporting: '/contacts · am 3. November geändert', icon: 'description'}];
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
