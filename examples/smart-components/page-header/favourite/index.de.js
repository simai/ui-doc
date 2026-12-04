// Die Seite bricht das Umschalten ab und setzt den Stern erst nach der simulierten Serverantwort.
const saveFavourite = (on) => new Promise((resolve) => setTimeout(() => resolve(on), 500));

const initialize = async () => {
  await customElements.whenDefined('sf-header-page');
  const header = document.querySelector('#page-header-favourite');
  const state = document.querySelector('#page-header-favourite-state');
  if (!header || header.dataset.exampleReady === 'true') return;
  header.dataset.exampleReady = 'true';

  header.addEventListener('sf-header-page-toggle', async (event) => {
    event.preventDefault();
    state.textContent = 'Wird gespeichert …';
    const saved = await saveFavourite(event.detail.on);
    header.setAttribute('star', saved ? 'on' : 'off');
    state.textContent = saved ? 'Auf dem Server gespeichert: Seite zu den Favoriten hinzugefügt.' : 'Auf dem Server gespeichert: Seite aus den Favoriten entfernt.';
  });
};

initialize();
