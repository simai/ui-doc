// 개인 필터 삭제는 다른 사람에게 영향을 주지 않으며 복구할 수 있어 즉시 실행합니다. 알림은 삭제한 필터의 이름과 ‘되돌리기’ 동작을 제공합니다.
const views = [
  {id: 'v1', text: '이번 주 내 주문', supporting: '상태: 신규, 결제 완료', icon: 'filter_alt'},
  {id: 'v2', text: '하루 넘게 답변 없음', supporting: '답변 없음, 생성 후 24시간 이상', icon: 'filter_alt'},
  {id: 'v3', text: '고액 주문', supporting: '최소 금액: 50,000 RUB', icon: 'filter_alt'},
];

const initialize = async () => {
  await Promise.all(['sf-list'].map((tag) => customElements.whenDefined(tag)));
  const list = document.querySelector('#own-views');
  const toasts = document.querySelector('#own-toasts');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  const render = () => list.setItems({items: views, options: {hasMore: false}});
  list.actions = [{id: 'delete', text: '삭제', icon: 'delete', destructive: true}];

  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action !== 'delete') return;
    const at = views.findIndex((view) => view.id === event.detail.ids[0]);
    if (at < 0) return;
    const [removed] = views.splice(at, 1);
    render();
    const toast = document.createElement('sf-toast');
    toast.setAttribute('icon', 'delete');
    toast.setAttribute('title', `필터 «${removed.text}» 삭제됨`);
    toast.setAttribute('action-text', '되돌리기');
    toast.setAttribute('action', 'undo');
    toast.setAttribute('duration', '8000');
    toast.addEventListener('sf-toast-action', () => {
      views.splice(Math.min(at, views.length), 0, removed);
      render();
      toast.remove();
    });
    toasts.append(toast);
  });

  render();
};

initialize();
