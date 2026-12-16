// 목록은 배치를 담당합니다. 페이지는 행을 전달하고 열린 행을 기록하며 요청된 작업을 처리합니다. 로그에 이벤트가 나타납니다.
const letters = [
  {id: 'l1', text: '웨비나 초대', supporting: '변경된 설정 27 10월', icon: 'mail'},
  {id: 'l2', text: '11월 소식', supporting: '초안', icon: 'mail'},
  {id: 'l3', text: '10월 청구서', supporting: '전송 완료 3 210 명에게 발송', icon: 'mail'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-overview');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'copy', text: '복사', icon: 'content_copy'},
    {id: 'delete', text: '삭제', icon: 'delete', destructive: true},
  ];
  list.setItems({items: letters, options: {hasMore: false}});
  list.selected = 'l2';
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
  list.addEventListener('sf-list-apply', (event) => {
    const [id] = event.detail.ids;
    if (event.detail.action === 'delete') list.detach(id);
  });
};

initialize();
