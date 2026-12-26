const SHOP = [
  {id: 'catalog', label: 'Catalog', href: '#catalog', children: [
    {id: 'pumps', label: 'Pumps', href: '#pumps'},
    {id: 'filters', label: 'Water filters', href: '#filters'},
    {id: 'heaters', label: 'Water heaters', href: '#heaters'}]},
  {id: 'delivery', label: 'Delivery', href: '#delivery'},
  {id: 'service', label: 'Service', href: '#service'},
  {id: 'about', label: 'About us', href: '#about'},
  {id: 'contacts', label: 'Contact', href: '#contacts'}];
const FOUND = [
  {id: 'g1', group: 'goods', title: 'AquaDrill 40 submersible pump', path: 'Catalog › Pumps', href: '#g1', icon: 'water_pump'},
  {id: 'g2', group: 'goods', title: 'AquaDrill 25 surface pump', path: 'Catalog › Pumps', href: '#g2', icon: 'water_pump'},
  {id: 'a1', group: 'pages', title: 'How to choose a well pump', path: 'Articles', href: '#a1', icon: 'article'}];
Promise.all(['sf-menu', 'sf-header-site', 'sf-search'].map((t) => customElements.whenDefined(t))).then(() => {
  const menu = document.getElementById('shop-menu');
  const search = document.getElementById('shop-search');
  menu.setAttribute('items', JSON.stringify(SHOP));
  menu.addEventListener('sf-menu-navigate', (event) => { event.preventDefault(); menu.setAttribute('current', event.detail.id); });
  search.provider = (query) => new Promise((resolve, reject) => setTimeout(() => {
    if (document.getElementById('search-fail').checked) { reject(new Error('Search unavailable')); return; }
    const q = String(query || '').toLowerCase();
    resolve({groups: [{id: 'goods', label: 'Products'}, {id: 'pages', label: 'Articles'}],
      items: q ? FOUND.filter((i) => (i.title + i.path).toLowerCase().includes(q)) : [],
      popular: ['well pump', 'under-sink filter']});
  }, 250));
  search.addEventListener('sf-search-navigate', (event) => event.preventDefault());
  document.getElementById('search-open').addEventListener('click', () => search.open());
});
