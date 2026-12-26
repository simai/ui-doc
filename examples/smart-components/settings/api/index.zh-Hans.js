// setValue 和 setAll 写入值但不触发事件；show 打开面板并定位到指定设置；reset 恢复声明的初始值，并为每个发生变化的项触发 changed。各方法均返回执行结果。

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const settings = document.querySelector('#settings-api');
  const values = document.querySelector('#settings-api-values');
  const print = () => { values.textContent = JSON.stringify(settings.values).replace(/,"/g, ', "'); };
  settings.addEventListener('sf-settings-changed', print);
  print();
  const calls = {
    setValue: () => ['setValue("theme", "dark")', settings.setValue('theme', 'dark')],
    setAll: () => ['setAll({font: "l", sound: false})', settings.setAll({font: 'l', sound: false})],
    show: async () => ['show("lang")', await settings.show('lang')],
    reset: () => ['reset()', settings.reset()],
    missing: () => ['setValue("zoom", 2)', settings.setValue('zoom', 2)],
  };
  // sf-button 会把 data-* 传给内部按钮，因此从带 data-call 的元素读取操作。
  document.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-call]');
    if (!button) return;
    event.stopPropagation();
    const [name, result] = await calls[button.dataset.call]();
    docara.example.log(name, result);
    print();
  });
};

initialize();
