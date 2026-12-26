// Um router de página única pequeno: os itens com valor e sem href são botões, e a própria página exibe a seção.
const sections = {home: 'Início', catalog: 'Catálogo', light: 'Iluminação'};
const router = {
  navigate(value) {
    document.querySelector('#breadcrumbs-router-title').textContent = sections[value] ?? value;
    document.querySelector('#breadcrumbs-router-text').textContent = `Seção «${sections[value] ?? value}» Aberto pelo roteador de páginas, o endereço do documento não mudou.`;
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
