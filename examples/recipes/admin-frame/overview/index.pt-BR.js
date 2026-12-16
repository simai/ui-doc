const MENU = [
  {group: true, label: 'Site', items: [
    {id: 'pages', label: 'Páginas', href: '#pages', icon: 'description'},
    {id: 'catalog', label: 'Catálogo', icon: 'category', children: [
      {id: 'goods', label: 'Produtos', href: '#goods'},
      {id: 'filters', label: 'Filtros de água', href: '#filters'},
      {id: 'sections', label: 'Seções', href: '#sections'}]},
    {id: 'orders', label: 'Pedidos', href: '#orders', icon: 'shopping_bag', count: 12},
    {id: 'forms', label: 'Formulários', href: '#forms', icon: 'list_alt'}]},
  {group: true, label: 'Gestão', items: [
    {id: 'users', label: 'Usuários', href: '#users', icon: 'group'},
    {id: 'look', label: 'Aparência', href: '#look', icon: 'palette'},
    {id: 'domains', label: 'Domínios', href: '#domains', icon: 'language'},
    {id: 'backups', label: 'Backups', href: '#backups', icon: 'backup'}]}];
const PAGES = [
  {id: 'p1', text: 'Página inicial', supporting: '/ · Atualizado hoje', icon: 'home'},
  {id: 'p2', text: 'Bombas de jardim', supporting: '/catalog/nasosy · projecto', icon: 'description'},
  {id: 'p3', text: 'Envio e pagamento', supporting: '/entrelivery · 12 de novembro atualizado 12 de novembro', icon: 'description'},
  {id: 'p4', text: 'Contato', supporting: '/contactos · 3 de novembro atualizado', icon: 'description'}];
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
