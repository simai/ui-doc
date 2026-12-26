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

// 宿主通过 renderItem 返回节点。自己的消息靠行末，助手消息显示浅色背景。
const entries = [
  {id: 'a1', author: 'me', own: true, text: '昨天有多少笔订单？'},
  {id: 'a2', author: 'assistant', 'author-name': '助手', text: '昨天有 42 笔订单，比前天多 8 笔。'},
  {id: 'a3', author: 'me', own: true, text: '其中有多少笔已付款？'},
  {id: 'a4', author: 'assistant', 'author-name': '助手', text: '已支付 37 笔，另有 5 笔待付款。'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-render');
  if (!feed || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.renderItem = (entry, {own}) => {
    const node = document.createElement('article');
    node.setAttribute('aria-label', own ? '你' : entry['author-name']);
    node.className = own
      ? 'p-1/2 radius-2 bg-primary-container color-on-primary-container'
      : 'p-1/2 radius-2 bg-surface-container';
    node.style.maxWidth = '80%';
    node.style.marginInlineStart = own ? 'auto' : '0';
    node.textContent = entry.text;
    return node;
  };
  feed.setItems({items: entries, options: {hasMore: false}});
};

initialize();
