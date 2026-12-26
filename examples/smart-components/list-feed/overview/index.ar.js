// مضيف يعيش في هذه الصفحة: إنه يسلم التعليقات ، ويجيب على طلب التاريخ السابق ويضيف تعليقًا خاصًا به.
const comments = [
  ['c3', 'anna', 'ليلى', 'اكتمل تصميم الكتالوج.'],
  ['c4', 'anna', 'ليلى', 'يرجى إلقاء نظرة على قسم الفلاتر.'],
  ['c5', 'me', 'أنت', 'لقد تحققت منه، فلتر السعر يجب أن يبدأ أولاً.'],
  ['c6', 'anna', 'ليلى', 'سأقوم بنقلها وإرسال نسخة جديدة.'],
  ['c7', 'ivan', 'إيفان', 'سأجعل نسخة المرشح جاهزة هذا المساء.'],
  ['c8', 'me', 'أنت', 'شكرا! يمكننا إطلاق غدا.'],
].map(([id, author, name, text]) => ({id, author, 'author-name': name, text, own: author === 'me'}));
const earlier = [
  {id: 'c1', author: 'me', 'author-name': 'أنت', own: true, text: 'آنا، كيف حال الكاتالوج?'},
  {id: 'c2', author: 'anna', 'author-name': 'ليلى', text: 'أنا الانتهاء من وسوف تظهر لك اليوم..'},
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
    feed.upsert({item: {id: `c${next}`, author: 'me', 'author-name': 'أنت', own: true, text: `التعليق ${next}`}});
    next += 1;
  });
};

initialize();
