// Einträge mit value und ohne href sind Schaltflächen. Der Router zeigt den gewählten Bereich an.
const sections = {home: 'Startseite', catalog: 'Katalog', light: 'Beleuchtung'};
const router = {
  navigate(value) {
    document.querySelector('#breadcrumbs-router-title').textContent = sections[value] ?? value;
    document.querySelector('#breadcrumbs-router-text').textContent = `Der Router hat „${sections[value] ?? value}“ geöffnet. Die Dokument-URL bleibt gleich.`;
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
