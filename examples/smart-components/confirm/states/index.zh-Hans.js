// 等待状态由实际点击产生：被点击的按钮显示加载指示器。示例自动选择“删除”；由于没有处理响应的宿主，组件会一直等待。
const initialize = async () => {
  await customElements.whenDefined('sf-confirm');
  const confirm = document.querySelector('sf-confirm[data-specimen="pending"]');
  if (!confirm || confirm.dataset.exampleReady === 'true') return;
  confirm.dataset.exampleReady = 'true';
  confirm.confirm();
};

initialize();
