// linhas: o nome no começo, o controle no final -- opções curtas em uma linha, um interruptor, um slider. Tudo é visto ao mesmo tempo.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
