// drill 模式在名称下方显示当前值；点击后在同一面板中选择并可返回。开关直接在行内切换。

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
