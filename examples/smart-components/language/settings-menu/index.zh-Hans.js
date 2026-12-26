// 在阅读设置中选择语言时，sf-settings 通过 sf-settings-changed 通知站点。实际站点会打开相应的语言页面，本例仅显示目标地址。

const WHERE = {
  'zh-hans': '页面将保留简体中文版：/zh-hans/…',
  en: '将打开英文版：/en/…',
};

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const result = document.querySelector('#language-settings-result');
  if (!result || result.dataset.exampleReady === 'true') return;
  result.dataset.exampleReady = 'true';
  document.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'language') return;
    result.textContent = WHERE[event.detail.value] ?? '';
  });
};

initialize();
