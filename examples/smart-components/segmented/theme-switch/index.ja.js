// スイッチは SF.Loader.setTheme を自ら呼び出します。テーマの変更が反映されるのは、すでにテーマが変更された後のタイミングです。
const initialize = async () => {
  await customElements.whenDefined('sf-segmented');
  const group = document.querySelector('sf-segmented[theme-switch]');
  if (!group || group.dataset.exampleReady === 'true') return;
  group.dataset.exampleReady = 'true';
  group.addEventListener('change', (event) => {
    docara.example.log('change', `value: ${event.detail.value}`);
  });
};

initialize();
