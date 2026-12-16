// L’esempio intercetta la navigazione. Il primo selettore usa il modello href. Il secondo mostra come conservare il resto del percorso cambiando il prefisso della lingua.

const PAGE = '/it/docs/install/';

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const pattern = document.querySelector('#language-url');
  const path = document.querySelector('#language-url-path');
  const status = document.querySelector('#language-url-status');
  if (!pattern || !path || !status || pattern.dataset.exampleReady === 'true') return;
  pattern.dataset.exampleReady = 'true';
  pattern.addEventListener('change', (event) => {
    event.preventDefault();
    status.textContent = `Il sito passerebbe a ${event.detail.href}`;
  });
  path.addEventListener('change', (event) => {
    event.preventDefault();
    const rest = PAGE.replace(/^\/[^/]+\//u, '/');
    status.textContent = `Dalla pagina ${PAGE} il sito passerebbe a /${event.detail.value}${rest}`;
  });
};

initialize();
