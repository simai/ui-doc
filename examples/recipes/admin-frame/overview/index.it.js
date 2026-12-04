const MENU = [
  {group: true, label: 'Sito web', items: [
    {id: 'pages', label: 'Pagine', href: '#pages', icon: 'description'},
    {id: 'catalog', label: 'Catalogo', icon: 'category', children: [
      {id: 'goods', label: 'Prodotti', href: '#goods'},
      {id: 'filters', label: 'Filtri per acqua', href: '#filters'},
      {id: 'sections', label: 'Sezioni', href: '#sections'}]},
    {id: 'orders', label: 'Ordini', href: '#orders', icon: 'shopping_bag', count: 12},
    {id: 'forms', label: 'Forme', href: '#forms', icon: 'list_alt'}]},
  {group: true, label: 'Gestione', items: [
    {id: 'users', label: 'Utenti', href: '#users', icon: 'group'},
    {id: 'look', label: 'Aspetto', href: '#look', icon: 'palette'},
    {id: 'domains', label: 'Domini', href: '#domains', icon: 'language'},
    {id: 'backups', label: 'Backup', href: '#backups', icon: 'backup'}]}];
const PAGES = [
  {id: 'p1', text: 'Partenza', supporting: '/ · aggiornato oggi', icon: 'home'},
  {id: 'p2', text: 'Pompe da giardino', supporting: '/catalogo/nasello · Progetto', icon: 'description'},
  {id: 'p3', text: 'Spedizione e pagamento', supporting: '/consegna · aggiornato il 12 novembre', icon: 'description'},
  {id: 'p4', text: 'Contatto', supporting: '/contatti · aggiornato il 3 novembre', icon: 'description'}];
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
