// An answer that arrives in parts: growing stays true while it is written,
// each part is a new upsert with a longer text; growing false ends it.
const parts = ['To return an item,', ' open your order', ' and click Return.'];
const answer = (text, growing) => ({id: 'a1', author: 'assistant', 'author-name': 'Assistant', text, growing});

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-growing');
  const finish = document.querySelector('#list-feed-growing-finish');
  const output = document.querySelector('#list-feed-growing-output');
  if (!feed || !finish || !output || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.addEventListener('sf-list-feed-completed', () => { output.value = 'Reply complete'; });
  feed.setItems({items: [{id: 'q1', author: 'me', own: true, text: 'How can I return an item?'}], options: {hasMore: false}});
  let text = '';
  parts.forEach((part, index) => {
    setTimeout(() => {
      text += part;
      feed.upsert({item: answer(text, true)});
    }, 400 * (index + 1));
  });
  finish.addEventListener('click', () => {
    text += ' Your refund will arrive in 3–5 days.';
    feed.upsert({item: answer(text, false)});
  }, {once: true});
};

initialize();
