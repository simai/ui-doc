// Un site peut proposer une adresse par langue. Le premier sélecteur utilise
// href="/{code}/". Choisir l’anglais mènerait à /en/. Le second conserve
// le chemin comme sur un site Docara. Les deux annulent change pour rester
// dans le cadre de l’exemple et affichent la destination à la place.

const PAGE = '/fr/docs/install/';

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const pattern = document.querySelector('#language-url');
  const path = document.querySelector('#language-url-path');
  const status = document.querySelector('#language-url-status');
  if (!pattern || !path || !status || pattern.dataset.exampleReady === 'true') return;
  pattern.dataset.exampleReady = 'true';
  pattern.addEventListener('change', (event) => {
    event.preventDefault();
    status.textContent = `Le site ouvrirait ${event.detail.href}`;
  });
  path.addEventListener('change', (event) => {
    event.preventDefault();
    const rest = PAGE.replace(/^\/[^/]+\//u, '/');
    status.textContent = `Depuis la page ${PAGE} le site ouvrirait /${event.detail.value}${rest}`;
  });
};

initialize();
