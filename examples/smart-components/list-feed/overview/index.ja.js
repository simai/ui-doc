// このページ上に存在するホストは、フィードにコメントを提供し、過去の履歴の要求に応じ、自身のコメントを追加します。
const comments = [
  ['c3', 'anna', '花', 'カタログのマッピングが完了です。'],
  ['c4', 'anna', '花', 'フィルターのセクションをご覧ください。'],
  ['c5', 'me', 'あなたです', '確認しました。価格フィルターは最初に表示するようにしてください。'],
  ['c6', 'anna', '花', '新しいバージョンを送ります。'],
  ['c7', 'ivan', '健', 'フィルター用のテキストを今晩に準備します。'],
  ['c8', 'me', 'あなたです', 'ありがとうございます！では明日、実行します。'],
].map(([id, author, name, text]) => ({id, author, 'author-name': name, text, own: author === 'me'}));
const earlier = [
  {id: 'c1', author: 'me', 'author-name': 'あなたです', own: true, text: '花さん、カタログの進み具合はいかがですか?'},
  {id: 'c2', author: 'anna', 'author-name': '花', text: '終了します。今日、ご紹介します。'},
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
    feed.upsert({item: {id: `c${next}`, author: 'me', 'author-name': 'あなたです', own: true, text: `コメント ${next}`}});
    next += 1;
  });
};

initialize();
