const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const items = [
  {src: 'assets/place-01-16x9-label.svg', alt: 'Collines et soleil au-dessus de la vallée', caption: 'Plan du site'},
  {src: 'assets/place-02-16x9-label.svg', alt: 'Ville au pied des collines', caption: 'Façade'},
  {src: 'assets/place-03-16x9-label.svg', alt: 'Lac entre les collines', caption: 'Vue sur le lac'},
];

const start = async () => {
  const SF = await sfReady();
  const state = document.querySelector('#gallery-viewer-state');
  document.querySelector('#gallery-viewer-files').addEventListener('click', async (event) => {
    const link = event.target.closest('a[data-index]');
    if (!link) return;
    event.preventDefault();
    // La visionneuse est fournie avec la galerie. Demandez-la d’abord au chargeur.
    await SF.Loader.ensure(['sf-gallery']);
    const viewer = SF.Gallery.view(items, {start: Number(link.dataset.index), opener: link});
    state.textContent = `Visionneuse ouverte: ${viewer.current} sur ${viewer.total}`;
  });
};

start();
