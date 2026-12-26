const SHOP = [
  {id: 'catalog', label: 'Catálogo', href: '#catalog', children: [
    {id: 'pumps', label: 'Bombas de agua', href: '#pumps'},
    {id: 'filters', label: 'Filtros de agua', href: '#filters'},
    {id: 'heaters', label: 'Calentadores de agua', href: '#heaters'}]},
  {id: 'delivery', label: 'Entrega', href: '#delivery'},
  {id: 'service', label: 'Servicio', href: '#service'},
  {id: 'about', label: 'Sobre la empresa', href: '#about'},
  {id: 'contacts', label: 'Contacto', href: '#contacts'}];
const FOUND = [
  {id: 'g1', group: 'goods', title: 'Bomba sumergible Aquabur-40', path: 'Catálogo › Bombas de agua', href: '#g1', icon: 'water_pump'},
  {id: 'g2', group: 'goods', title: 'Bomba de superficie Aquabur-25', path: 'Catálogo › Bombas de agua', href: '#g2', icon: 'water_pump'},
  {id: 'a1', group: 'pages', title: 'Cómo elegir una bomba de pozo', path: 'Artículos', href: '#a1', icon: 'article'}];
Promise.all(['sf-menu', 'sf-header-site', 'sf-search'].map((t) => customElements.whenDefined(t))).then(() => {
  const menu = document.getElementById('shop-menu');
  const search = document.getElementById('shop-search');
  menu.setAttribute('items', JSON.stringify(SHOP));
  menu.addEventListener('sf-menu-navigate', (event) => { event.preventDefault(); menu.setAttribute('current', event.detail.id); });
  search.provider = (query) => new Promise((resolve, reject) => setTimeout(() => {
    if (document.getElementById('search-fail').checked) { reject(new Error('Búsqueda no disponible')); return; }
    const q = String(query || '').toLowerCase();
    resolve({groups: [{id: 'goods', label: 'Productos'}, {id: 'pages', label: 'Artículos'}],
      items: q ? FOUND.filter((i) => (i.title + i.path).toLowerCase().includes(q)) : [],
      popular: ['bomba de pozo', 'filtro bajo fregadero']});
  }, 250));
  search.addEventListener('sf-search-navigate', (event) => event.preventDefault());
  document.getElementById('search-open').addEventListener('click', () => search.open());
});
