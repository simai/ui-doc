const result = document.querySelector('#breadcrumbs-hidden');

// 点击省略号会报告隐藏的层级，并展开路径。
document.querySelector('.sf-breadcrumbs').addEventListener('sf-breadcrumb-click', (event) => {
  const hidden = event.detail.item.hiddenItems.map((item) => item.textContent.trim());
  result.textContent = `隐藏层级：${hidden.join(', ')}`;
});
