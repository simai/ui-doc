// Un sitio con una dirección por idioma. El primer selector tiene el patrón href="/{code}/", por lo que una opción se abriría /en/; la segunda mantiene el resto de la ruta, como lo hace un sitio Docara. Ambos cancelar el cambio aquí para que el marco del ejemplo se queda donde está, y decir dónde el sitio iría.

const PAGE = '/es/docs/install/';

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const pattern = document.querySelector('#language-url');
  const path = document.querySelector('#language-url-path');
  const status = document.querySelector('#language-url-status');
  if (!pattern || !path || !status || pattern.dataset.exampleReady === 'true') return;
  pattern.dataset.exampleReady = 'true';
  pattern.addEventListener('change', (event) => {
    event.preventDefault();
    status.textContent = `El sitio pasaría a ${event.detail.href}`;
  });
  path.addEventListener('change', (event) => {
    event.preventDefault();
    const rest = PAGE.replace(/^\/[^/]+\//u, '/');
    status.textContent = `Desde la página ${PAGE} El sitio pasaría a /${event.detail.value}${rest}`;
  });
};

initialize();
