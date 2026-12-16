// shortcut-listen pressa o botão como um clique, então sf-button-press segue.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  const button = document.querySelector('sf-button[shortcut-listen][shortcut="alt+k"]');
  if (!button || button.dataset.exampleReady === 'true') return;
  button.dataset.exampleReady = 'true';
  button.addEventListener('sf-button-press', () => docara.example.log('sf-button-press', 'Busca'));
};

initialize();
