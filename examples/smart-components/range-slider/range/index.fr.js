// change est émis lorsque l’utilisateur relâche la poignée ou la déplace au clavier. Le filtre n’est donc actualisé qu’une fois par choix.
const initializePriceRange = async () => {
  const slider = document.getElementById('price-range');
  const output = document.getElementById('price-range-output');
  if (!slider || !output || slider.dataset.exampleReady === 'true') return;
  slider.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-slider-range');
  slider.addEventListener('change', (event) => {
    const [from, to] = event.detail.values;
    output.value = `Prix: ${from}–${to} RUB`;
  });
};

initializePriceRange();
