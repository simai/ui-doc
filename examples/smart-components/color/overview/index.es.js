// Dos colores, por lo que la diferencia entre “elegido” y “heredado” se puede ver lado a lado: el primero lleva un valor, el segundo no lleva ninguno y muestra el color que se aplica mientras permanece vacío.
const initializeColourExample = async () => {
  const status = document.getElementById('colour-status');
  if (!status || status.dataset.exampleReady === 'true') return;
  status.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-color');
  for (const colour of document.querySelectorAll('#brand-colour, #accent-colour')) {
    colour.addEventListener('change', (event) => {
      // Un valor vacío significa que el color heredado se aplica de nuevo, que no es el mismo que el color escrito: sólo el primero sigue el tema.
      const {name, value} = event.detail;
      status.textContent = value ? `${name}: ${value}` : `${name}: Hereda`;
    });
  }
};

initializeColourExample();
