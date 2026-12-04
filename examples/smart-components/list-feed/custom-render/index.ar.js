// المضيف يقرر كيف يبدو entry: renderItem يعيد عقدة. الإدخالات الخاصة تقف في نهاية السطر، المساعد على ملء نغمي.
const entries = [
  {id: 'a1', author: 'me', own: true, text: 'كم عدد الطلبات التي وصلت أمس?'},
  {id: 'a2', author: 'assistant', 'author-name': 'مساعد', text: 'بالأمس تلقينا 42 أوامر, حتى 8 من اليوم السابق.'},
  {id: 'a3', author: 'me', own: true, text: 'كم عدد الذين تم دفعهم?'},
  {id: 'a4', author: 'assistant', 'author-name': 'مساعد', text: 'المدفوع 37, آخر 5 في انتظار الدفع.'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-render');
  if (!feed || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.renderItem = (entry, {own}) => {
    const node = document.createElement('article');
    node.setAttribute('aria-label', own ? 'أنت' : entry['author-name']);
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
