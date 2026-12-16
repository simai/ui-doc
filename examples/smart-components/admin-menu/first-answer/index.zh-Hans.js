// 页面直接使用初始响应渲染菜单，菜单项是普通链接。此示例拦截链接点击以停留在当前页面。
addEventListener('click', (event) => {
  const link = event.composedPath().find((node) => node.tagName === 'A');
  if (link?.getAttribute('href')?.startsWith('#')) event.preventDefault();
});
