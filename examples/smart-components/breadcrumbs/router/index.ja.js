// 単一ページ用の簡単なルーターです。value があり href のない項目はボタンになり、選んだセクションはページ側で表示します。
const sections = {home: 'ホーム', catalog: 'カタログ', light: '照明'};
const router = {
  navigate(value) {
    document.querySelector('#breadcrumbs-router-title').textContent = sections[value] ?? value;
    document.querySelector('#breadcrumbs-router-text').textContent = `セクション «${sections[value] ?? value}» ルーターでページが開かれましたが、ドキュメントのアドレスは変更されませんでした.`;
  },
};

const initialize = async () => {
  await customElements.whenDefined('sf-breadcrumbs');
  const crumbs = document.querySelector('#breadcrumbs-router');
  if (!crumbs || crumbs.dataset.exampleReady === 'true') return;
  crumbs.dataset.exampleReady = 'true';
  crumbs.onItemClick((item) => {
    if (item.href || item.ellipsis) return;
    router.navigate(item.value);
  });
};

initialize();
