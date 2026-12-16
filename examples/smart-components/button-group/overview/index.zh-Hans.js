// 每次选择新选项都会发出 change 事件，日志显示当前值。
const initialize = async () => {
  await customElements.whenDefined('sf-segmented');
  const group = document.querySelector('sf-segmented');
  if (!group || group.dataset.exampleReady === 'true') return;
  group.dataset.exampleReady = 'true';
  group.addEventListener('change', (event) => {
    docara.example.log('change', `value: ${event.detail.value}`);
  });
};

initialize();
