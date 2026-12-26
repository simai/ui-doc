document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-list-feed').then(() => {
  SF.language.register('sf-list-feed', 'zh-Hans', {
    "earlier-text": "查看更早的内容",
    "empty-text": "暂无记录",
    "latest-label": "跳到最新内容",
    "loading-earlier-text": "正在加载更早的记录",
    "new-text": "新内容",
    "log-label": "记录",
    "region-label": "动态流",
    "you-text": "你"
  });
});

// 没有记录时显示空状态插槽。
const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-empty');
  if (!feed || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.setItems({items: [], options: {hasMore: false}});
};

initialize();
