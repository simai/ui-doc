// 这些卡片指向真实文档页面。本例取消导航请求并留在原处，与使用自定义路由的页面相同。
document.querySelectorAll('sf-pager').forEach((pager) => {
  if (pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.addEventListener('sf-pager-navigate', (event) => event.preventDefault());
});
