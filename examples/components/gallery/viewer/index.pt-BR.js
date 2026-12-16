const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const items = [
  {src: 'assets/place-01-16x9-label.svg', alt: 'Colinas e sol sobre o vale', caption: 'Plano do lote'},
  {src: 'assets/place-02-16x9-label.svg', alt: 'Cidade ao pé das colinas', caption: 'Fronteira'},
  {src: 'assets/place-03-16x9-label.svg', alt: 'Lago entre colinas', caption: 'Vista para o lago'},
];

const start = async () => {
  const SF = await sfReady();
  const state = document.querySelector('#gallery-viewer-state');
  document.querySelector('#gallery-viewer-files').addEventListener('click', async (event) => {
    const link = event.target.closest('a[data-index]');
    if (!link) return;
    event.preventDefault();
    // O script do visualizador vem junto com a galeria: peça ao carregador para obter ele primeiro.
    await SF.Loader.ensure(['sf-gallery']);
    const viewer = SF.Gallery.view(items, {start: Number(link.dataset.index), opener: link});
    state.textContent = `Visível em exibição: ${viewer.current} de ${viewer.total}`;
  });
};

start();
