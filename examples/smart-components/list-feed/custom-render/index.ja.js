// ホストがエントリの外観を決定します：renderItem はノードを返します。自らのエントリは列の末尾に、アシスタントのエントリはトーンフィルをもってその場にいます。
const entries = [
  {id: 'a1', author: 'me', own: true, text: '先日、何件の注文が届きましたか?'},
  {id: 'a2', author: 'assistant', 'author-name': 'アシスタント', text: '昨日に到達しました 42 注文、に 8 先日より多いです。'},
  {id: 'a3', author: 'me', own: true, text: 'そのうちどれだけが支払われていますか?'},
  {id: 'a4', author: 'assistant', 'author-name': 'アシスタント', text: '支払済み 37, さらに 5 支払いを待ちます。'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-render');
  if (!feed || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.renderItem = (entry, {own}) => {
    const node = document.createElement('article');
    node.setAttribute('aria-label', own ? 'あなたです' : entry['author-name']);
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
