// Um botão abre o painel; uma escolha avança, um interruptor ativa sua linha. O log lista a solicitação (alteração) e o fato (alterado).

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
