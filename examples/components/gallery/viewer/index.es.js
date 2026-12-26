const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const items = [
  {src: 'assets/place-01-16x9-label.svg', alt: 'Colinas y sol sobre el valle', caption: 'Plano de la parcela'},
  {src: 'assets/place-02-16x9-label.svg', alt: 'Ciudad al pie de las colinas', caption: 'Fachada'},
  {src: 'assets/place-03-16x9-label.svg', alt: 'Lago entre colinas', caption: 'Vista del lago'},
];

const start = async () => {
  const SF = await sfReady();
  const state = document.querySelector('#gallery-viewer-state');
  document.querySelector('#gallery-viewer-files').addEventListener('click', async (event) => {
    const link = event.target.closest('a[data-index]');
    if (!link) return;
    event.preventDefault();
    // El visor se distribuye con la galería. Solicita primero el módulo al cargador.
    await SF.Loader.ensure(['sf-gallery']);
    const viewer = SF.Gallery.view(items, {start: Number(link.dataset.index), opener: link});
    state.textContent = `Visor abierto: ${viewer.current} de ${viewer.total}`;
  });
};

start();
