// 部分で回答が到達する：成長が続く間は、書かれた段階で正確に保持され、各部分はより長いテキストを持つアップセットとして更新される；成長が終了すると終了する。
const parts = ['商品を返品するには,', ' 注文を開いてください', ' そして「元に戻す」をクリックしてください».'];
const answer = (text, growing) => ({id: 'a1', author: 'assistant', 'author-name': 'アシスタント', text, growing});

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-growing');
  const finish = document.querySelector('#list-feed-growing-finish');
  const output = document.querySelector('#list-feed-growing-output');
  if (!feed || !finish || !output || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.addEventListener('sf-list-feed-completed', () => { output.value = '回答は完了しました'; });
  feed.setItems({items: [{id: 'q1', author: 'me', own: true, text: '商品を返品する方法です?'}], options: {hasMore: false}});
  let text = '';
  parts.forEach((part, index) => {
    setTimeout(() => {
      text += part;
      feed.upsert({item: answer(text, true)});
    }, 400 * (index + 1));
  });
  finish.addEventListener('click', () => {
    text += ' お金はここに来るでしょう 3–5 日。';
    feed.upsert({item: answer(text, false)});
  }, {once: true});
};

initialize();
