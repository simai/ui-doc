const MENU = [
  {group: true, label: 'Site', items: [
    {id: 'pages', label: 'Pages', href: '#pages', icon: 'description'},
    {id: 'catalog', label: 'Catalogue', icon: 'category', children: [
      {id: 'goods', label: 'Produits', href: '#goods'},
      {id: 'filters', label: 'Filtres à eau', href: '#filters'},
      {id: 'sections', label: 'Rubriques', href: '#sections'}]},
    {id: 'orders', label: 'Commandes', href: '#orders', icon: 'shopping_bag', count: 12},
    {id: 'forms', label: 'Formulaires', href: '#forms', icon: 'list_alt'}]},
  {group: true, label: 'Gestion', items: [
    {id: 'users', label: 'Utilisateurs', href: '#users', icon: 'group'},
    {id: 'look', label: 'Présentation visuelle', href: '#look', icon: 'palette'},
    {id: 'domains', label: 'Domaines', href: '#domains', icon: 'language'},
    {id: 'backups', label: 'Sauvegardes', href: '#backups', icon: 'backup'}]}];
const PAGES = [
  {id: 'p1', text: 'Accueil', supporting: '/ · Modifiée aujourd’hui', icon: 'home'},
  {id: 'p2', text: 'Pompes de jardin', supporting: '/catalog/nasosy · Brouillon', icon: 'description'},
  {id: 'p3', text: 'Livraison et paiement.', supporting: '/delivery · Modifiée le 12 novembre', icon: 'description'},
  {id: 'p4', text: 'Contacts', supporting: '/contacts · Modifiée le 3 novembre', icon: 'description'}];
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
