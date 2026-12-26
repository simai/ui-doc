const SHOP = [
  {id: 'catalog', label: 'Catalogue', href: '#catalog', children: [
    {id: 'pumps', label: 'Pompes', href: '#pumps'},
    {id: 'filters', label: 'Filtres à eau', href: '#filters'},
    {id: 'heaters', label: 'Chauffe-eau', href: '#heaters'}]},
  {id: 'delivery', label: 'Livraison', href: '#delivery'},
  {id: 'service', label: 'Services', href: '#service'},
  {id: 'about', label: 'À propos', href: '#about'},
  {id: 'contacts', label: 'Contacts', href: '#contacts'}];
const FOUND = [
  {id: 'g1', group: 'goods', title: 'Pompe immergée Aquabur-40', path: 'Catalogue › Pompes', href: '#g1', icon: 'water_pump'},
  {id: 'g2', group: 'goods', title: 'Pompe de surface Aquabur-25', path: 'Catalogue › Pompes', href: '#g2', icon: 'water_pump'},
  {id: 'a1', group: 'pages', title: 'Comment choisir une pompe à puits', path: 'Articles', href: '#a1', icon: 'article'}];
Promise.all(['sf-menu', 'sf-header-site', 'sf-search'].map((t) => customElements.whenDefined(t))).then(() => {
  const menu = document.getElementById('shop-menu');
  const search = document.getElementById('shop-search');
  menu.setAttribute('items', JSON.stringify(SHOP));
  menu.addEventListener('sf-menu-navigate', (event) => { event.preventDefault(); menu.setAttribute('current', event.detail.id); });
  search.provider = (query) => new Promise((resolve, reject) => setTimeout(() => {
    if (document.getElementById('search-fail').checked) { reject(new Error('Recherche non disponible')); return; }
    const q = String(query || '').toLowerCase();
    resolve({groups: [{id: 'goods', label: 'Produits'}, {id: 'pages', label: 'Articles'}],
      items: q ? FOUND.filter((i) => (i.title + i.path).toLowerCase().includes(q)) : [],
      popular: ['Pompe à puits', 'filtre sous évier']});
  }, 250));
  search.addEventListener('sf-search-navigate', (event) => event.preventDefault());
  document.getElementById('search-open').addEventListener('click', () => search.open());
});
