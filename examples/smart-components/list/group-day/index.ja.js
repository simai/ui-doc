// group-by="day" は、読み手の時区における各行の日付のカレンダー日をグループ分けします。ここでの日付は現在から数えられています。
const hoursAgo = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-day');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 't1', text: '商品の返品', supporting: '依頼書を作成してください…', date: hoursAgo(0.5)},
    {id: 't2', text: '四半期計画', supporting: '明日、送ります。', date: hoursAgo(26)},
    {id: 't3', text: 'レポートへのアクセス', date: hoursAgo(28)},
    {id: 't4', text: '料金プラン', date: hoursAgo(24 * 9)},
  ], options: {hasMore: false}});
};

initialize();
