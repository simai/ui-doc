const SHOP = [
  {id: 'catalog', label: 'Catalogo', href: '#catalog', children: [
    {id: 'pumps', label: 'Pompe', href: '#pumps'},
    {id: 'filters', label: 'Filtri per acqua', href: '#filters'},
    {id: 'heaters', label: 'Scaldacqua', href: '#heaters'}]},
  {id: 'delivery', label: 'Consegna', href: '#delivery'},
  {id: 'service', label: 'Servizio', href: '#service'},
  {id: 'about', label: 'Chi siamo', href: '#about'},
  {id: 'contacts', label: 'Contatto', href: '#contacts'}];
const FOUND = [
  {id: 'g1', group: 'goods', title: 'Pompa sommergibile AquaDrill 40', path: 'Catalogo › Pompe', href: '#g1', icon: 'water_pump'},
  {id: 'g2', group: 'goods', title: 'Pompa di superficie AquaDrill 25', path: 'Catalogo › Pompe', href: '#g2', icon: 'water_pump'},
  {id: 'a1', group: 'pages', title: 'Come scegliere una pompa di pozzo', path: 'Articoli', href: '#a1', icon: 'article'}];
Promise.all(['sf-menu', 'sf-header-site', 'sf-search'].map((t) => customElements.whenDefined(t))).then(() => {
  const menu = document.getElementById('shop-menu');
  const search = document.getElementById('shop-search');
  menu.setAttribute('items', JSON.stringify(SHOP));
  menu.addEventListener('sf-menu-navigate', (event) => { event.preventDefault(); menu.setAttribute('current', event.detail.id); });
  search.provider = (query) => new Promise((resolve, reject) => setTimeout(() => {
    if (document.getElementById('search-fail').checked) { reject(new Error('Ricerca non disponibile')); return; }
    const q = String(query || '').toLowerCase();
    resolve({groups: [{id: 'goods', label: 'Prodotti'}, {id: 'pages', label: 'Articoli'}],
      items: q ? FOUND.filter((i) => (i.title + i.path).toLowerCase().includes(q)) : [],
      popular: ['pompa bene', 'filtro sotto-lavello']});
  }, 250));
  search.addEventListener('sf-search-navigate', (event) => event.preventDefault());
  document.getElementById('search-open').addEventListener('click', () => search.open());
});
