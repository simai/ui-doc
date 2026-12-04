// I due campi mostrano la differenza tra un colore scelto e uno ereditato:
// il primo ha un valore esplicito, il secondo è vuoto e mostra
// il colore che si applica finché resta vuoto.
const initializeColourExample = async () => {
  const status = document.getElementById('colour-status');
  if (!status || status.dataset.exampleReady === 'true') return;
  status.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-color');
  for (const colour of document.querySelectorAll('#brand-colour, #accent-colour')) {
    colour.addEventListener('change', (event) => {
      // Un valore vuoto ripristina il colore ereditato: è diverso
      // dal selezionare esplicitamente lo stesso colore: solo quello ereditato segue il tema.
      const {name, value} = event.detail;
      status.textContent = value ? `${name}: ${value}` : `${name}: ereditato`;
    });
  }
};

initializeColourExample();
