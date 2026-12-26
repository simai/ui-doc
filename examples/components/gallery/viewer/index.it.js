const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const items = [
  {src: 'assets/place-01-16x9-label.svg', alt: 'Colline e sole sulla valle', caption: 'Planimetria del terreno'},
  {src: 'assets/place-02-16x9-label.svg', alt: 'Città ai piedi delle colline', caption: 'Facciata'},
  {src: 'assets/place-03-16x9-label.svg', alt: 'Lago tra le colline', caption: 'Vista sul lago'},
];

const start = async () => {
  const SF = await sfReady();
  const state = document.querySelector('#gallery-viewer-state');
  document.querySelector('#gallery-viewer-files').addEventListener('click', async (event) => {
    const link = event.target.closest('a[data-index]');
    if (!link) return;
    event.preventDefault();
    // Il visualizzatore viene distribuito insieme alla galleria. Prima di aprirlo, chiedi al loader di caricarlo.
    await SF.Loader.ensure(['sf-gallery']);
    const viewer = SF.Gallery.view(items, {start: Number(link.dataset.index), opener: link});
    state.textContent = `Anteprima aperta: ${viewer.current} di ${viewer.total}`;
  });
};

start();
