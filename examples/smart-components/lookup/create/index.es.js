// La página crea la etiqueta, como lo haría un servidor: después de un momento responde con el nuevo elemento, que el campo elige; se rechaza un nombre vacío.
const initializeCreateExample = async () => {
  await customElements.whenDefined('sf-input-lookup');
  const field = document.getElementById('lookup-create');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.addEventListener('sf-input-lookup-create', (event) => {
    const {text, respond} = event.detail;
    respond(new Promise((resolve) => {
      setTimeout(() => resolve(text.length < 2
        ? {error: 'El nombre de la etiqueta debe tener al menos dos letras'}
        : {value: `tag-${Date.now()}`, label: text, icon: 'sell'}), 500);
    }));
  });
};

initializeCreateExample();
