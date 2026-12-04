// セクション名の隣の矢印から行のブランチが開く。クリックなしでパネルを表示するように、例では現在のページへのパスをコードから開く: 「カタログ」を行の下に、それに隣に「ナスプス・ケイホウ」を表示する。行は「もう少し」にセクションが入ったり出たりする際にパネルを閉じる。読者がブランチを開閉するまで、例ではそのパスを再び開く。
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
