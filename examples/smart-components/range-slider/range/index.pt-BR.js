// O evento change é disparado ao soltar o marcador ou movê-lo pelo teclado. Assim, o filtro é recarregado uma vez por escolha, ao fim do arraste.
const initializePriceRange = async () => {
  const slider = document.getElementById('price-range');
  const output = document.getElementById('price-range-output');
  if (!slider || !output || slider.dataset.exampleReady === 'true') return;
  slider.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-slider-range');
  slider.addEventListener('change', (event) => {
    const [from, to] = event.detail.values;
    const format = new Intl.NumberFormat('pt-BR');
    output.value = `Preço: R$ ${format.format(from)}–${format.format(to)}`;
  });
};

initializePriceRange();
