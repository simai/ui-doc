// theme-cycle は SF.Loader 経由でテーマを切り替えます。この例のページは theme_switch=true で独自のテーマを使うため、変更は例の中だけに適用され、新しいテーマが change で通知されます。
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
