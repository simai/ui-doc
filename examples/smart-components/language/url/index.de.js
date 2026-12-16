// Der erste Schalter verwendet das URL-Muster /{code}/. Der zweite erhält den restlichen Pfad. Beide brechen den Wechsel ab und zeigen die Zieladresse an.
const PAGE = '/de/docs/install/';

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const pattern = document.querySelector('#language-url');
  const path = document.querySelector('#language-url-path');
  const status = document.querySelector('#language-url-status');
  if (!pattern || !path || !status || pattern.dataset.exampleReady === 'true') return;
  pattern.dataset.exampleReady = 'true';
  pattern.addEventListener('change', (event) => {
    event.preventDefault();
    status.textContent = `Die Website würde zu dieser Adresse wechseln: ${event.detail.href}`;
  });
  path.addEventListener('change', (event) => {
    event.preventDefault();
    const rest = PAGE.replace(/^\/[^/]+\//u, '/');
    status.textContent = `Zieladresse von ${PAGE} aus: /${event.detail.value}${rest}`;
  });
};

initialize();
