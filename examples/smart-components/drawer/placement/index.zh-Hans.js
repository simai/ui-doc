customElements.whenDefined('sf-drawer').then(() => {
  document.documentElement.lang = 'zh-Hans';
  SF.language.register('sf-drawer', 'zh-Hans', {
    "close-label": "关闭面板",
    "handle-label": "调整面板大小",
    "back-label": "返回"
  });
});

// 按钮通过脚本打开面板时，关闭按钮位于顶栏末端。用行端按钮和 aria-controls 触发时，两者会对齐。
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer']);
  for (const button of document.querySelectorAll('[data-side-panel]')) {
    const drawer = document.getElementById(button.dataset.sidePanel);
    button.addEventListener('click', () => {
      for (const other of document.querySelectorAll('sf-drawer[open]')) if (other !== drawer) other.close();
      drawer.toggle();
    });
  }
};

start();
