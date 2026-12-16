// 每种语言有独立地址。第一个选择器使用 href="/{code}/"（如 /en/），第二个保留原页面路径。示例取消 change 并显示目标地址，避免框架发生跳转。

const PAGE = '/zh-hans/docs/install/';

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const pattern = document.querySelector('#language-url');
  const path = document.querySelector('#language-url-path');
  const status = document.querySelector('#language-url-status');
  if (!pattern || !path || !status || pattern.dataset.exampleReady === 'true') return;
  pattern.dataset.exampleReady = 'true';
  pattern.addEventListener('change', (event) => {
    event.preventDefault();
    status.textContent = `网站将跳转至 ${event.detail.href}`;
  });
  path.addEventListener('change', (event) => {
    event.preventDefault();
    const rest = PAGE.replace(/^\/[^/]+\//u, '/');
    status.textContent = `从 ${PAGE} 页面，网站将跳转至 /${event.detail.value}${rest}`;
  });
};

initialize();
