const result = document.querySelector('#breadcrumbs-hidden');

// 省略記号から、隠れている階層とパス全体を確認できます。
document.querySelector('.sf-breadcrumbs').addEventListener('sf-breadcrumb-click', (event) => {
  const hidden = event.detail.item.hiddenItems.map((item) => item.textContent.trim());
  result.textContent = `省略した階層：${hidden.join(', ')}`;
});
