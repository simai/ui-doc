// La estrella muestra sólo lo que el "servidor" ha guardado: la página cancela la palanca, espera la respuesta y establece la estrella misma. Aquí el servidor es una pausa.
const saveFavourite = (on) => new Promise((resolve) => setTimeout(() => resolve(on), 500));

const initialize = async () => {
  await customElements.whenDefined('sf-header-page');
  const header = document.querySelector('#page-header-favourite');
  const state = document.querySelector('#page-header-favourite-state');
  if (!header || header.dataset.exampleReady === 'true') return;
  header.dataset.exampleReady = 'true';

  header.addEventListener('sf-header-page-toggle', async (event) => {
    event.preventDefault();
    state.textContent = 'Guardar…';
    const saved = await saveFavourite(event.detail.on);
    header.setAttribute('star', saved ? 'on' : 'off');
    state.textContent = saved ? 'Servidor guardó: página en favoritos.' : 'Servidor guardó: página quitada de favoritos.';
  });
};

initialize();
