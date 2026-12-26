const initialize = async () => {
  await customElements.whenDefined('sf-gallery');
  const gallery = document.querySelector('#gallery-counter');
  const counter = document.querySelector('#gallery-counter-value');
  if (!gallery || gallery.dataset.exampleReady === 'true') return;
  gallery.dataset.exampleReady = 'true';

  // L’evento change indica la posizione e il numero di immagini.
  gallery.addEventListener('change', (event) => {
    counter.textContent = `${event.detail.current} di ${event.detail.total}`;
  });
  document.querySelector('#gallery-counter-open').addEventListener('click', () => gallery.open(3));
};

initialize();
