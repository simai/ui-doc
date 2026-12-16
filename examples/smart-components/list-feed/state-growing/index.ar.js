// الإجابة التي تصل إلى أجزاء: النمو يبقى true أثناء كتابته ، كل جزء هو صعود جديد مع نص أطول ؛ نمو false ينهيه.
const parts = ['لإرجاع عنصر,', ' افتح طلبك', ' واضغط على «استعادة».'];
const answer = (text, growing) => ({id: 'a1', author: 'assistant', 'author-name': 'مساعد', text, growing});

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-growing');
  const finish = document.querySelector('#list-feed-growing-finish');
  const output = document.querySelector('#list-feed-growing-output');
  if (!feed || !finish || !output || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.addEventListener('sf-list-feed-completed', () => { output.value = 'اكتمل الرد'; });
  feed.setItems({items: [{id: 'q1', author: 'me', own: true, text: 'كيف يمكنني إرجاع عنصر?'}], options: {hasMore: false}});
  let text = '';
  parts.forEach((part, index) => {
    setTimeout(() => {
      text += part;
      feed.upsert({item: answer(text, true)});
    }, 400 * (index + 1));
  });
  finish.addEventListener('click', () => {
    text += ' سوف يصلك المبلغ المسترد 3–5 أيام.';
    feed.upsert({item: answer(text, false)});
  }, {once: true});
};

initialize();
