// 項目が存在しない場合：列の代わりに空のスロットが表示されます。
const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-empty');
  if (!feed || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.setItems({items: [], options: {hasMore: false}});
};

initialize();
