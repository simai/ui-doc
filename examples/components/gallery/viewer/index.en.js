const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const items = [
  {src: 'assets/place-01-16x9-label.svg', alt: 'Hills and sun above the valley', caption: 'Site plan'},
  {src: 'assets/place-02-16x9-label.svg', alt: 'City at the foot of the hills', caption: 'Facade'},
  {src: 'assets/place-03-16x9-label.svg', alt: 'Lake between hills', caption: 'Lake view'},
];

const start = async () => {
  const SF = await sfReady();
  const state = document.querySelector('#gallery-viewer-state');
  document.querySelector('#gallery-viewer-files').addEventListener('click', async (event) => {
    const link = event.target.closest('a[data-index]');
    if (!link) return;
    event.preventDefault();
    // The viewer script comes with the gallery: ask the loader for it first.
    await SF.Loader.ensure(['sf-gallery']);
    const viewer = SF.Gallery.view(items, {start: Number(link.dataset.index), opener: link});
    state.textContent = `Viewer open: ${viewer.current} of ${viewer.total}`;
  });
};

start();
