document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-include').then(() => {
  SF.language.register('sf-include', 'zh-Hans', {
    "failed": "无法加载此页面区块。",
    "offline": "网络已断开。连接恢复后会自动加载。",
    "retry": "重试"
  });
});

// 此示例直接模拟 404，以免无来源的预览框请求文档站时引发跨域错误。
const realFetch = window.fetch.bind(window);
window.fetch = (input, init) => String(input).includes('/parts/missing/')
  ? Promise.resolve(new Response('', { status: 404, statusText: 'Not Found' }))
  : realFetch(input, init);
document.getElementById('part-missing').setAttribute('src', '/ru/parts/missing/');
