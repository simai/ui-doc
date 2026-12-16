// 페이지가 열린 행을 결정하고 해당 ID를 다시 기록합니다.
const initializeOpenExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-open');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 'm1', text: '주문 № 1042 결제 완료', supporting: '오늘, 9:40', icon: 'mail'},
    {id: 'm2', text: '배송 후기', supporting: '어제', icon: 'mail'},
    {id: 'm3', text: '주문 반품 № 1017', supporting: '12 11월', icon: 'mail'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => {
    list.selected = event.detail.id;
  });
};

initializeOpenExample();
