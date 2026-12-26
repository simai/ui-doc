// `change` llega una vez que un mango es liberado o movido por una llave, no mientras se arrastra, por lo que el filtro se recarga una vez por decisión.
const initializePriceRange = async () => {
  const slider = document.getElementById('price-range');
  const output = document.getElementById('price-range-output');
  if (!slider || !output || slider.dataset.exampleReady === 'true') return;
  slider.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-slider-range');
  slider.addEventListener('change', (event) => {
    const [from, to] = event.detail.values;
    output.value = `Precio: ${from}–${to} RUB`;
  });
};

initializePriceRange();
