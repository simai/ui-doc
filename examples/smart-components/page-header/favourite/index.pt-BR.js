// A estrela exibe apenas o que o "servidor" salvou: a página cancela o toggle, espera pela resposta e define a estrela por si só. Aqui o servidor é uma pausa.
const saveFavourite = (on) => new Promise((resolve) => setTimeout(() => resolve(on), 500));

const initialize = async () => {
  await customElements.whenDefined('sf-header-page');
  const header = document.querySelector('#page-header-favourite');
  const state = document.querySelector('#page-header-favourite-state');
  if (!header || header.dataset.exampleReady === 'true') return;
  header.dataset.exampleReady = 'true';

  header.addEventListener('sf-header-page-toggle', async (event) => {
    event.preventDefault();
    state.textContent = 'Salvar…';
    const saved = await saveFavourite(event.detail.on);
    header.setAttribute('star', saved ? 'on' : 'off');
    state.textContent = saved ? 'Servidor salvou: página marcada.' : 'Servidor salvou: página removida dos favoritos.';
  });
};

initialize();
