// change wird erst nach dem Loslassen des Griffs oder nach
// einer Tastatureingabe ausgelöst. So lädt der Filter einmal pro Änderung neu.
const initializePriceRange = async () => {
  const slider = document.getElementById('price-range');
  const output = document.getElementById('price-range-output');
  if (!slider || !output || slider.dataset.exampleReady === 'true') return;
  slider.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-slider-range');
  slider.addEventListener('change', (event) => {
    const [from, to] = event.detail.values;
    output.value = `Preis: ${from}–${to} €`;
  });
};

initializePriceRange();
