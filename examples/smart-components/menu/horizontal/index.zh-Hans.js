// 点击栏目旁的箭头展开分支。本例通过代码打开当前页面的路径：“商品目录”位于导航行下方，“泵设备”位于旁边。当栏目移入或移出“更多”时面板会关闭；在读者手动操作前，示例会重新展开该路径。
const showOpen = async () => {
  await customElements.whenDefined('sf-menu');
  const menu = document.getElementById('row-panels');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  let touched = false;
  const open = async () => {
    if (touched) return;
    for (const id of ['catalog', 'pumps']) await menu.open(id);
  };
  menu.addEventListener('sf-menu-toggle', (event) => {
    if (event.detail.source === 'user') touched = true;
  });
  menu.addEventListener('sf-menu-overflow', open);
  await menu.updateComplete;
  await open();
};

showOpen();
