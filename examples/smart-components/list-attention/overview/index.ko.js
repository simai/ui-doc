// 작업 링크는 취소 가능한 sf-list-attention-navigate를 보내고 라우터가 이동을 처리할 수 있습니다. 버튼은 sf-list-attention-apply를 보내며 호스트가 작업을 실행하고 목록을 갱신합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-list-attention');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const list = document.querySelector('sf-list-attention');
  list.addEventListener('sf-list-attention-navigate', (event) => {
    event.preventDefault();
    docara.example.log('sf-list-attention-navigate', event.detail);
  });
  list.addEventListener('sf-list-attention-apply', (event) => {
    docara.example.log('sf-list-attention-apply', event.detail);
    if (event.detail.action === 'restart') list.items = list.items.filter((item) => item.id !== event.detail.id);
  });
};

initialize();
