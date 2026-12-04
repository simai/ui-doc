// rows 模式左侧为名称，右侧可并列展示短选项、开关和滑块，所有设置一目了然。

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
