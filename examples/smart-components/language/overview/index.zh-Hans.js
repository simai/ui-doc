// apply="none" 仅改变选择器的值。示例显示各选择器触发的变化，保持页面语言不变。

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
