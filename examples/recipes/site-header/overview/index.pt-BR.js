const SHOP = [
  {id: 'catalog', label: 'Catálogo', href: '#catalog', children: [
    {id: 'pumps', label: 'Bombas', href: '#pumps'},
    {id: 'filters', label: 'Filtros de água', href: '#filters'},
    {id: 'heaters', label: 'Aquecedores de água', href: '#heaters'}]},
  {id: 'delivery', label: 'Entrega', href: '#delivery'},
  {id: 'service', label: 'Serviço', href: '#service'},
  {id: 'about', label: 'Sobre nós', href: '#about'},
  {id: 'contacts', label: 'Contato', href: '#contacts'}];
const FOUND = [
  {id: 'g1', group: 'goods', title: 'Bomba submersível AquaDrill 40', path: 'Catálogo › Bombas', href: '#g1', icon: 'water_pump'},
  {id: 'g2', group: 'goods', title: 'Bomba de superfície AquaDrill 25', path: 'Catálogo › Bombas', href: '#g2', icon: 'water_pump'},
  {id: 'a1', group: 'pages', title: 'Como escolher uma bomba de poço', path: 'Artigos', href: '#a1', icon: 'article'}];
Promise.all(['sf-menu', 'sf-header-site', 'sf-search'].map((t) => customElements.whenDefined(t))).then(() => {
  const menu = document.getElementById('shop-menu');
  const search = document.getElementById('shop-search');
  menu.setAttribute('items', JSON.stringify(SHOP));
  menu.addEventListener('sf-menu-navigate', (event) => { event.preventDefault(); menu.setAttribute('current', event.detail.id); });
  search.provider = (query) => new Promise((resolve, reject) => setTimeout(() => {
    if (document.getElementById('search-fail').checked) { reject(new Error('Pesquisar indisponível')); return; }
    const q = String(query || '').toLowerCase();
    resolve({groups: [{id: 'goods', label: 'Produtos'}, {id: 'pages', label: 'Artigos'}],
      items: q ? FOUND.filter((i) => (i.title + i.path).toLowerCase().includes(q)) : [],
      popular: ['bomba bem', 'filtro sub-sink']});
  }, 250));
  search.addEventListener('sf-search-navigate', (event) => event.preventDefault());
  document.getElementById('search-open').addEventListener('click', () => search.open());
});
