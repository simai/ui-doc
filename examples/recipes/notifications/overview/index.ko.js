// 상단 종 아이콘에서 알림을 엽니다. 읽지 않은 행에 ‘새 알림’을 표시하고 종에는 그 개수를 표시합니다. 행을 열면 읽음 처리하고 ‘모두 읽음으로 표시’는 전체에 적용합니다. ‘읽지 않음’은 남은 항목만 표시합니다. 알림은 사용자의 시간대를 기준으로 날짜별로 묶습니다.
const now = new Date();
const at = (days, hours, minutes) => {
  const date = new Date(now);
  date.setDate(date.getDate() - days);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};
const notes = [
  {id: 'n1', text: '새 주문 1042', supporting: '안나 벨로바 · 3,490 RUB', icon: 'shopping_bag', date: at(0, 9, 41), unread: true},
  {id: 'n2', text: '백업을 만들지 못했습니다', supporting: '디스크에 공간이 없습니다.', icon: 'error', date: at(0, 4, 0), unread: true},
  {id: 'n3', text: '상품명 : 열주기’', supporting: '5 별들 · ‘하루 종일 따뜻하게 유지’', icon: 'reviews', date: at(1, 18, 12), unread: true},
  {id: 'n4', text: '주문 결제 완료 1039', supporting: '올레크 사핀 · 6,750 RUB', icon: 'payments', date: at(1, 11, 30)},
  {id: 'n5', text: '인증서 연장', supporting: 'nord-wind.ru · 12월 14일까지', icon: 'verified', date: at(3, 10, 0)},
];

const initialize = async () => {
  await Promise.all(['sf-list', 'sf-popover', 'sf-segmented', 'sf-button-icon'].map((tag) => customElements.whenDefined(tag)));
  const root = document.querySelector('#notify-root');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  const list = document.querySelector('#notify-list');
  const bell = document.querySelector('#notify-bell');
  const filter = document.querySelector('#notify-filter');
  const readAll = document.querySelector('#notify-read-all');
  let shown = 'all';

  const render = () => {
    const unread = notes.filter((note) => note.unread).length;
    const rows = notes
      .filter((note) => shown === 'all' || note.unread)
      .map(({unread: isUnread, ...note}) => ({...note, badge: isUnread ? {text: '새 알림', tone: 'info'} : undefined}));
    list.setItems({items: rows, options: {hasMore: false}});
    bell.setAttribute('badge-count', String(unread));
    bell.setAttribute('badge-label', unread ? `${unread} 개 읽지 않음` : '');
    filter.items = [{value: 'all', label: '전체'}, {value: 'unread', label: '읽지 않음', count: unread}];
    filter.value = shown;
    readAll.toggleAttribute('disabled', !unread);
  };

  list.addEventListener('sf-list-open', (event) => {
    const note = notes.find((entry) => entry.id === event.detail.id);
    if (note) note.unread = false;
    render();
  });
  readAll.addEventListener('click', () => {
    notes.forEach((note) => { note.unread = false; });
    render();
    docara.example.log('read-all', {});
  });
  filter.addEventListener('change', (event) => {
    shown = event.detail.value;
    render();
  });

  render();
};

initialize();
