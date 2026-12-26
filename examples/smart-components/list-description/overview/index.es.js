// Un enlace de valor pregunta sf-list-description-navigate primero: una página con un router lo cancela y va allí mismo; aquí la solicitud se muestra en el registro.
const initialize = async () => {
  await customElements.whenDefined('sf-list-description');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.querySelector('sf-list-description').addEventListener('sf-list-description-navigate', (event) => {
    event.preventDefault();
    docara.example.log('sf-list-description-navigate', event.detail);
  });
};

initialize();
