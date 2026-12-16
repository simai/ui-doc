// 응답이 도착하는 동안 growing을 true로 유지합니다.
// 조각마다 더 길어진 텍스트로 upsert를 호출하고 끝나면 growing을 false로 설정합니다.
const parts = ['상품을 반품하려면', ' 주문을 열고', ' ‘반품’을 누르세요.'];
const answer = (text, growing) => ({id: 'a1', author: 'assistant', 'author-name': '어시스턴트', text, growing});

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-growing');
  const finish = document.querySelector('#list-feed-growing-finish');
  const output = document.querySelector('#list-feed-growing-output');
  if (!feed || !finish || !output || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.addEventListener('sf-list-feed-completed', () => { output.value = '응답 완료'; });
  feed.setItems({items: [{id: 'q1', author: 'me', own: true, text: '상품을 반품하려면 어떻게 하나요?'}], options: {hasMore: false}});
  let text = '';
  parts.forEach((part, index) => {
    setTimeout(() => {
      text += part;
      feed.upsert({item: answer(text, true)});
    }, 400 * (index + 1));
  });
  finish.addEventListener('click', () => {
    text += ' 환불에는 3~5일이 걸립니다.';
    feed.upsert({item: answer(text, false)});
  }, {once: true});
};

initialize();
