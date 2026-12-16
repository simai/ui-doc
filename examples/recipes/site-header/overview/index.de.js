const SHOP = [
  {id: 'catalog', label: 'Katalog', href: '#catalog', children: [
    {id: 'pumps', label: 'Pumpen', href: '#pumps'},
    {id: 'filters', label: 'Wasserfilter', href: '#filters'},
    {id: 'heaters', label: 'Warmwasserbereiter', href: '#heaters'}]},
  {id: 'delivery', label: 'Versand', href: '#delivery'},
  {id: 'service', label: 'Service', href: '#service'},
  {id: 'about', label: 'Über uns', href: '#about'},
  {id: 'contacts', label: 'Kontakt', href: '#contacts'}];
const FOUND = [
  {id: 'g1', group: 'goods', title: 'Tauchpumpe Aquabur-40', path: 'Katalog › Pumpen', href: '#g1', icon: 'water_pump'},
  {id: 'g2', group: 'goods', title: 'Oberflächenpumpe Aquabur-25', path: 'Katalog › Pumpen', href: '#g2', icon: 'water_pump'},
  {id: 'a1', group: 'pages', title: 'So wählen Sie eine Brunnenpumpe', path: 'Artikel', href: '#a1', icon: 'article'}];
Promise.all(['sf-menu', 'sf-header-site', 'sf-search'].map((t) => customElements.whenDefined(t))).then(() => {
  const menu = document.getElementById('shop-menu');
  const search = document.getElementById('shop-search');
  menu.setAttribute('items', JSON.stringify(SHOP));
  menu.addEventListener('sf-menu-navigate', (event) => { event.preventDefault(); menu.setAttribute('current', event.detail.id); });
  search.provider = (query) => new Promise((resolve, reject) => setTimeout(() => {
    if (document.getElementById('search-fail').checked) { reject(new Error('Suche nicht verfügbar')); return; }
    const q = String(query || '').toLowerCase();
    resolve({groups: [{id: 'goods', label: 'Produkte'}, {id: 'pages', label: 'Artikel'}],
      items: q ? FOUND.filter((i) => (i.title + i.path).toLowerCase().includes(q)) : [],
      popular: ['Brunnenpumpe', 'Untertischfilter']});
  }, 250));
  search.addEventListener('sf-search-navigate', (event) => event.preventDefault());
  document.getElementById('search-open').addEventListener('click', () => search.open());
});
