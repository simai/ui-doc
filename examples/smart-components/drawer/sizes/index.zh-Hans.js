customElements.whenDefined('sf-drawer').then(() => {
  document.documentElement.lang = 'zh-Hans';
  SF.language.register('sf-drawer', 'zh-Hans', {
    "close-label": "关闭面板",
    "handle-label": "调整面板大小",
    "back-label": "返回"
  });
});

// 四个面板均从同侧打开，方便比较宽度。示例采用 1280 px 的桌面宽度；窄于 44rem 时四者都会占满屏幕。
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer']);
  for (const button of document.querySelectorAll('[data-size-panel]')) {
    const drawer = document.getElementById(button.dataset.sizePanel);
    button.addEventListener('click', () => {
      // 每次仅显示一个面板，先关闭之前打开的面板。
      for (const other of document.querySelectorAll('sf-drawer[open]')) if (other !== drawer) other.close();
      drawer.toggle();
    });
  }
};

start();
