// 按钮打开面板。点击选项进入下一级，开关直接在行内切换。日志分别记录更改请求 change 和已完成的更改 changed。

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
