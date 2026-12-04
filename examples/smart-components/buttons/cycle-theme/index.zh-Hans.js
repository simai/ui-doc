// theme-cycle 通过 SF.Loader 切换主题。本示例通过 theme_switch=true 使用独立主题；按钮只切换示例的主题，并通过 change 事件报告新值。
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
