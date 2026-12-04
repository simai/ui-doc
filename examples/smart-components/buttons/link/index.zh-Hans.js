// 带有 href 的按钮会渲染为 <a>。示例阻止页面跳转，并输出目标地址；ftp: 地址仍渲染为 <button>。
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('click', (event) => {
    const host = event.target.closest('sf-button');
    if (!host) return;
    const link = event.target.closest('a[href]');
    if (link) {
      event.preventDefault();
      docara.example.log('<a>', link.getAttribute('href'));
    } else {
      docara.example.log('<button>', '不是链接：不支持 ftp: 协议');
    }
  });
};

initialize();
