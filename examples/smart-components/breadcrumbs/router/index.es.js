// Un pequeño single-page router: los elementos con valor y sin href son botones, y la página misma muestra la sección.
const sections = {home: 'Inicio', catalog: 'Catálogo', light: 'Iluminación'};
const router = {
  navigate(value) {
    document.querySelector('#breadcrumbs-router-title').textContent = sections[value] ?? value;
    document.querySelector('#breadcrumbs-router-text').textContent = `Sección «${sections[value] ?? value}» abierto por el router de páginas, la dirección del documento no cambió.`;
  },
};

const initialize = async () => {
  await customElements.whenDefined('sf-breadcrumbs');
  const crumbs = document.querySelector('#breadcrumbs-router');
  if (!crumbs || crumbs.dataset.exampleReady === 'true') return;
  crumbs.dataset.exampleReady = 'true';
  crumbs.onItemClick((item) => {
    if (item.href || item.ellipsis) return;
    router.navigate(item.value);
  });
};

initialize();
