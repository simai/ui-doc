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

// 页面提供评论，响应加载历史的请求，并可添加自己的评论。
const comments = [
  ['c3', 'anna', '林悦', '目录设计稿已完成。'],
  ['c4', 'anna', '林悦', '请看一下筛选部分。'],
  ['c5', 'me', '你', '看过了，建议把价格筛选放在首位。'],
  ['c6', 'anna', '林悦', '我会调整并发来新版本。'],
  ['c7', 'ivan', '周明', '我会在今晚之前准备好筛选文案。'],
  ['c8', 'me', '你', '谢谢！那我们明天上线。'],
].map(([id, author, name, text]) => ({id, author, 'author-name': name, text, own: author === 'me'}));
const earlier = [
  {id: 'c1', author: 'me', 'author-name': '你', own: true, text: '林悦，目录进展如何？'},
  {id: 'c2', author: 'anna', 'author-name': '林悦', text: '快完成了，今天给你看。'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-overview');
  const add = document.querySelector('#list-feed-overview-add');
  if (!feed || !add || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.setItems({items: comments, options: {hasMore: true}});
  feed.addEventListener('sf-list-feed-load-more', () => {
    setTimeout(() => feed.prependItems({items: earlier, options: {hasMore: false}}), 600);
  });
  let next = 9;
  add.addEventListener('click', () => {
    feed.upsert({item: {id: `c${next}`, author: 'me', 'author-name': '你', own: true, text: `备注 ${next}`}});
    next += 1;
  });
};

initialize();
