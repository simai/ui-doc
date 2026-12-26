// 호스트는 피드에 댓글을 전달하고 이전 기록 요청을 처리하며 새 댓글을 추가합니다.
const comments = [
  ['c3', 'anna', '안나', '카탈로그 시안을 완성했습니다.'],
  ['c4', 'anna', '안나', '필터 부분을 확인해 주세요.'],
  ['c5', 'me', '나', '확인했습니다. 가격 필터를 맨 앞에 두면 좋겠습니다.'],
  ['c6', 'anna', '안나', '수정해서 새 버전을 보내겠습니다.'],
  ['c7', 'ivan', '이반', '필터 문구는 저녁까지 준비하겠습니다.'],
  ['c8', 'me', '나', '감사합니다! 그럼 내일 시작합시다.'],
].map(([id, author, name, text]) => ({id, author, 'author-name': name, text, own: author === 'me'}));
const earlier = [
  {id: 'c1', author: 'me', 'author-name': '나', own: true, text: '안나, 카탈로그 작업은 어떻게 되어 가나요?'},
  {id: 'c2', author: 'anna', 'author-name': '안나', text: '마무리 중입니다. 오늘 보여드릴게요.'},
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
    feed.upsert({item: {id: `c${next}`, author: 'me', 'author-name': '나', own: true, text: `메모 ${next}`}});
    next += 1;
  });
};

initialize();
