// Un router minimo per una pagina singola. Le voci con value e senza href sono pulsanti: la pagina mostra la sezione scelta.
const sections = {home: 'Home', catalog: 'Catalogo', light: 'Illuminazione'};
const router = {
  navigate(value) {
    document.querySelector('#breadcrumbs-router-title').textContent = sections[value] ?? value;
    document.querySelector('#breadcrumbs-router-text').textContent = `Sezione «${sections[value] ?? value}» aperta dal router della pagina senza cambiare l’indirizzo del documento.`;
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
