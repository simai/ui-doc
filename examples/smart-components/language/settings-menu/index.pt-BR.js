// A linguagem como uma linha das configurações de leitura: sf-settings informa a escolha com sf-settings-changed, e o site abre a página na própria linguagem selecionada. Aqui, a linha abaixo indica para onde o leitor será direcionado.

const WHERE = {
  'pt-BR': 'A página continuaria em russo: /pt-br/…',
  en: 'A versão em inglês abriria: /en/…',
};

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const result = document.querySelector('#language-settings-result');
  if (!result || result.dataset.exampleReady === 'true') return;
  result.dataset.exampleReady = 'true';
  document.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'language') return;
    result.textContent = WHERE[event.detail.value] ?? '';
  });
};

initialize();
