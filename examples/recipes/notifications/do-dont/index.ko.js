// 알림 행의 첫 줄에는 발생한 일, 둘째 줄에는 관련 내용을 표시하고 읽지 않은 항목에는 ‘새 알림’을 붙입니다.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#notes-do');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'a', text: '새 주문 1042', supporting: '안나 벨로바 · 3,490 RUB', icon: 'shopping_bag', badge: {text: '새 알림', tone: 'info'}},
    {id: 'b', text: '주문 결제 완료 1039', supporting: '올레크 사핀 · 6,750 RUB', icon: 'payments'},
  ], options: {hasMore: false}});
};

initialize();
