// La page annule le changement automatique et attend la réponse simulée du serveur.
const saveFavourite = (on) => new Promise((resolve) => setTimeout(() => resolve(on), 500));

const initialize = async () => {
  await customElements.whenDefined('sf-header-page');
  const header = document.querySelector('#page-header-favourite');
  const state = document.querySelector('#page-header-favourite-state');
  if (!header || header.dataset.exampleReady === 'true') return;
  header.dataset.exampleReady = 'true';

  header.addEventListener('sf-header-page-toggle', async (event) => {
    event.preventDefault();
    state.textContent = 'Enregistrement…';
    const saved = await saveFavourite(event.detail.on);
    header.setAttribute('star', saved ? 'on' : 'off');
    state.textContent = saved ? 'Page ajoutée aux favoris sur le serveur.' : 'Page retirée des favoris sur le serveur.';
  });
};

initialize();
