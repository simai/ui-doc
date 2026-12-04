// Um site com endereço por idioma. O primeiro picker segue o padrão href="/{code}/", então uma escolha abriria /en/; o segundo mantém o restante do caminho, como faz um site Docara. Ambos cancelam a mudança aqui para que o quadro do exemplo permaneça no local, e indicam para onde o site iria.

const PAGE = '/pt-br/docs/install/';

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const pattern = document.querySelector('#language-url');
  const path = document.querySelector('#language-url-path');
  const status = document.querySelector('#language-url-status');
  if (!pattern || !path || !status || pattern.dataset.exampleReady === 'true') return;
  pattern.dataset.exampleReady = 'true';
  pattern.addEventListener('change', (event) => {
    event.preventDefault();
    status.textContent = `O site passaria para ${event.detail.href}`;
  });
  path.addEventListener('change', (event) => {
    event.preventDefault();
    const rest = PAGE.replace(/^\/[^/]+\//u, '/');
    status.textContent = `A partir da página ${PAGE} O site passaria para /${event.detail.value}${rest}`;
  });
};

initialize();
