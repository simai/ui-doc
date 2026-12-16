// change viene emesso quando si rilascia una maniglia o la si sposta con la tastiera,
// senza emettere eventi durante il trascinamento: il filtro si aggiorna una volta per scelta.
const initializePriceRange = async () => {
  const slider = document.getElementById('price-range');
  const output = document.getElementById('price-range-output');
  if (!slider || !output || slider.dataset.exampleReady === 'true') return;
  slider.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-slider-range');
  slider.addEventListener('change', (event) => {
    const [from, to] = event.detail.values;
    output.value = `Prezzo: ${from}–${to} €`;
  });
};

initializePriceRange();
