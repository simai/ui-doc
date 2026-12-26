// O botão de ciclo percorre seus valores a cada pressionamento e indica o novo valor no campo de mudança. O botão de velocidade exibe cada valor como texto ao lado do ícone; o botão de ordenação exibe cada valor como um ícone próprio.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('change', (event) => {
    if (event.target.localName !== 'sf-button') return;
    docara.example.log('change', {previous: event.detail.previous, value: event.detail.value});
  });
};

initialize();
