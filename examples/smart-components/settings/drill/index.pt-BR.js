// drill: o valor está sob o nome; um botão de pressão abre as opções no mesmo painel com uma opção de volta. Um interruptor permanece na sua linha.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
