// Compare os dois campos. O primeiro contém uma cor escolhida. O segundo está vazio e exibe a cor herdada.
const initializeColourExample = async () => {
  const status = document.getElementById('colour-status');
  if (!status || status.dataset.exampleReady === 'true') return;
  status.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-color');
  for (const colour of document.querySelectorAll('#brand-colour, #accent-colour')) {
    colour.addEventListener('change', (event) => {
      // Um valor vazio volta a usar a cor herdada e acompanha o tema. Definir explicitamente a mesma cor fixa o valor.
      const {name, value} = event.detail;
      status.textContent = value ? `${name}: ${value}` : `${name}: herdada`;
    });
  }
};

initializeColourExample();
