// Ambas listas muestran los mismos tres sitios. La primera solo identifica
// el sitio con incidencias y la segunda añade una insignia a cada fila.
const rows = [
  {id: 'a', text: 'Tienda', supporting: 'viento-del-norte.example', icon: 'storefront'},
  {id: 'b', text: 'Blog', supporting: 'travel-notes.example', icon: 'article', badge: {text: 'Certificado', tone: 'warning'}},
  {id: 'c', text: 'Sitio de presentación', supporting: 'simai.example', icon: 'language'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const good = document.querySelector('#rows-do');
  const bad = document.querySelector('#rows-dont');
  if (!good || good.dataset.exampleReady === 'true') return;
  good.dataset.exampleReady = 'true';
  good.setItems({items: rows, options: {hasMore: false}});
  bad.setItems({items: rows.map((row) => ({...row, badge: row.badge ?? {text: 'En funcionamiento', tone: 'success'}})), options: {hasMore: false}});
};

initialize();
