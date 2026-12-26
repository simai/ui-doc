const MANY = ['Catalogo', 'Consegna', 'Servizio', 'Chi siamo', 'Contatto', 'Articoli', 'Offerte speciali', 'ingrosso', 'Carriere', 'Garanzia']
  .map((label, i) => ({id: i ? 'm' + i : 'catalog', label, href: '#m' + i}));
customElements.whenDefined('sf-menu').then(() => document.getElementById('many-menu').setAttribute('items', JSON.stringify(MANY)));
