// shortcut-listen은 클릭과 마찬가지로 버튼을 누르므로 sf-button-press가 발생합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  const button = document.querySelector('sf-button[shortcut-listen][shortcut="alt+k"]');
  if (!button || button.dataset.exampleReady === 'true') return;
  button.dataset.exampleReady = 'true';
  button.addEventListener('sf-button-press', () => docara.example.log('sf-button-press', '검색'));
};

initialize();
