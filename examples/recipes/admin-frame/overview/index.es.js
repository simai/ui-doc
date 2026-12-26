const MENU = [
  {group: true, label: 'Sitio', items: [
    {id: 'pages', label: 'Páginas', href: '#pages', icon: 'description'},
    {id: 'catalog', label: 'Catálogo', icon: 'category', children: [
      {id: 'goods', label: 'Productos', href: '#goods'},
      {id: 'filters', label: 'Filtros de agua', href: '#filters'},
      {id: 'sections', label: 'Secciones', href: '#sections'}]},
    {id: 'orders', label: 'Pedidos', href: '#orders', icon: 'shopping_bag', count: 12},
    {id: 'forms', label: 'Formularios', href: '#forms', icon: 'list_alt'}]},
  {group: true, label: 'Administración', items: [
    {id: 'users', label: 'Usuarios', href: '#users', icon: 'group'},
    {id: 'look', label: 'Diseño', href: '#look', icon: 'palette'},
    {id: 'domains', label: 'Dominios', href: '#domains', icon: 'language'},
    {id: 'backups', label: 'Copias de seguridad', href: '#backups', icon: 'backup'}]}];
const PAGES = [
  {id: 'p1', text: 'Inicio', supporting: '/ · modificada hoy', icon: 'home'},
  {id: 'p2', text: 'Bombas de agua para el jardín', supporting: '/catalog/nasosy · borrador', icon: 'description'},
  {id: 'p3', text: 'Entrega y pago', supporting: '/delivery · modificada el 12 de noviembre', icon: 'description'},
  {id: 'p4', text: 'Contacto', supporting: '/contacts · modificada el 3 de noviembre', icon: 'description'}];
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
