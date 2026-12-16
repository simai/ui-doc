// Lo que una página podría enviar a análisis: las secciones leen, en orden.
const read = [];
const analytics = {track: (name, id) => read.push(id)};

const initialize = async () => {
  await customElements.whenDefined('sf-contents');
  const contents = document.querySelector('#contents-change');
  const state = document.querySelector('#contents-change-state');
  if (!contents || contents.dataset.exampleReady === 'true') return;
  contents.dataset.exampleReady = 'true';

  contents.addEventListener('sf-contents-change', ({detail}) => {
    analytics.track('section', detail.id);
    state.textContent = `Secciones leídas: ${read.map((id) => document.getElementById(id)?.textContent).join(' → ')}`;
  });
};

initialize();
