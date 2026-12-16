// 组件自行调用 SF.Loader.setTheme，change 事件在主题切换完成后发出。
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
