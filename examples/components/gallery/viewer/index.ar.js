const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const items = [
  {src: 'assets/place-01-16x9-label.svg', alt: 'تلال وشمس فوق الوادي', caption: 'مخطّط الموقع'},
  {src: 'assets/place-02-16x9-label.svg', alt: 'المدينة عند سفح التلال', caption: 'الواجهة'},
  {src: 'assets/place-03-16x9-label.svg', alt: 'بحيرة بين التلال', caption: 'إطلالة على البحيرة'},
];

const start = async () => {
  const SF = await sfReady();
  const state = document.querySelector('#gallery-viewer-state');
  document.querySelector('#gallery-viewer-files').addEventListener('click', async (event) => {
    const link = event.target.closest('a[data-index]');
    if (!link) return;
    event.preventDefault();
    // يتوفّر برنامج العارض مع المعرض. اطلبه أولًا من أداة التحميل.
    await SF.Loader.ensure(['sf-gallery']);
    const viewer = SF.Gallery.view(items, {start: Number(link.dataset.index), opener: link});
    state.textContent = `المعاينة مفتوحة: ${viewer.current} من ${viewer.total}`;
  });
};

start();
