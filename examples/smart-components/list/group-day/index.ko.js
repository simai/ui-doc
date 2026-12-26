// group-by="day"는 독자의 시간대에서 행 날짜의 달력 일자를 기준으로 묶습니다. 이 예제에서는 현재 시각을 기준으로 날짜를 계산합니다.
const hoursAgo = (hours) => new Date(Date.now() - hours * 3600 * 1000).toISOString();

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-day');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.setItems({items: [
    {id: 't1', text: '상품 반품', supporting: '어시스턴트: 요청서를 작성하세요…', date: hoursAgo(0.5)},
    {id: 't2', text: '분기 계획', supporting: '나: 내일 보내겠습니다', date: hoursAgo(26)},
    {id: 't3', text: '보고서 접근 권한', date: hoursAgo(28)},
    {id: 't4', text: '요금제', date: hoursAgo(24 * 9)},
  ], options: {hasMore: false}});
};

initialize();
