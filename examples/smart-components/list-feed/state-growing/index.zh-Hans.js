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

// 回复分段到达。生成期间 growing 保持为 true，每次以更长的文本更新同一条记录；结束时设为 false。
const parts = ['如需退货,', ' 请打开订单', ' 然后点击“退货”。'];
const answer = (text, growing) => ({id: 'a1', author: 'assistant', 'author-name': '助手', text, growing});

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-growing');
  const finish = document.querySelector('#list-feed-growing-finish');
  const output = document.querySelector('#list-feed-growing-output');
  if (!feed || !finish || !output || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.addEventListener('sf-list-feed-completed', () => { output.value = '回复已完成'; });
  feed.setItems({items: [{id: 'q1', author: 'me', own: true, text: '如何退货？'}], options: {hasMore: false}});
  let text = '';
  parts.forEach((part, index) => {
    setTimeout(() => {
      text += part;
      feed.upsert({item: answer(text, true)});
    }, 400 * (index + 1));
  });
  finish.addEventListener('click', () => {
    text += ' 款项将在 3 至 5 天内退回。';
    feed.upsert({item: answer(text, false)});
  }, {once: true});
};

initialize();
