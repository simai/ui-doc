// “商品目录”的 region 为 catalog，可打开与页头等宽的面板，每个子栏目一列。没有 <template slot="region-catalog"> 时使用菜单子项生成内容。本例自动展开面板；当栏目移入或移出“更多”时会重新展开，直到读者手动操作。
const showOpen = async () => {
  await customElements.whenDefined('sf-menu');
  const menu = document.getElementById('row-region');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  let touched = false;
  const open = async () => {
    if (touched) return;
    for (const id of ['catalog']) await menu.open(id);
  };
  menu.addEventListener('sf-menu-toggle', (event) => {
    if (event.detail.source === 'user') touched = true;
  });
  menu.addEventListener('sf-menu-overflow', open);
  await menu.updateComplete;
  await open();
};

showOpen();
