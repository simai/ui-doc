// Um tile interativo é um único botão: ao ser pressionado, envia o evento sf-tile-metric-open com o id do elemento, e a página abre os detalhes por si só.

const initialize = async () => {
  await customElements.whenDefined('sf-tile-metric');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('sf-tile-metric-open', (event) => {
    docara.example.log('sf-tile-metric-open', event.detail);
  });
};

initialize();
