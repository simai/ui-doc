// Le premier champ contient une couleur choisie. Le second reste vide et affiche la couleur héritée, ce qui permet de comparer les deux états.
const initializeColourExample = async () => {
  const status = document.getElementById('colour-status');
  if (!status || status.dataset.exampleReady === 'true') return;
  status.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-color');
  for (const colour of document.querySelectorAll('#brand-colour, #accent-colour')) {
    colour.addEventListener('change', (event) => {
      // Une valeur vide rétablit l’héritage. Si la même couleur a été choisie explicitement, elle ne suit plus les changements de thème.
      const {name, value} = event.detail;
      status.textContent = value ? `${name}: ${value}` : `${name}: hérité`;
    });
  }
};

initializeColourExample();
