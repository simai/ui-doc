// «カタログ» は region: "catalog" を持つ。ヘッダーと同じ幅の領域を展開し、サブセクションごとに1列を配置する。メニュー内に <template slot="region-catalog"> が存在しない場合、その領域はアイテムの子要素から生成される。クリックなしで表示するには、例ではコードから開く。行は「さらに」に移動または移動する際に閉じ、読者がブランチを開閉するまで再び開く。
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
