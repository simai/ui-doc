// 호스트는 renderItem에서 노드를 반환하여 각 항목의 모양을 결정합니다.
// 내 메시지는 줄 끝에 정렬하고 어시스턴트 메시지에는 배경색을 적용합니다.
const entries = [
  {id: 'a1', author: 'me', own: true, text: '어제 주문이 몇 건 들어왔나요?'},
  {id: 'a2', author: 'assistant', 'author-name': '어시스턴트', text: '어제 접수된 주문은 42건으로 그제보다 8건 많습니다.'},
  {id: 'a3', author: 'me', own: true, text: '그중 결제가 완료된 주문은 몇 건인가요?'},
  {id: 'a4', author: 'assistant', 'author-name': '어시스턴트', text: '37건은 결제가 완료되었고 나머지 5건은 결제 대기 중입니다.'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-feed');
  const feed = document.querySelector('#list-feed-render');
  if (!feed || feed.dataset.exampleReady === 'true') return;
  feed.dataset.exampleReady = 'true';
  feed.renderItem = (entry, {own}) => {
    const node = document.createElement('article');
    node.setAttribute('aria-label', own ? '나' : entry['author-name']);
    node.className = own
      ? 'p-1/2 radius-2 bg-primary-container color-on-primary-container'
      : 'p-1/2 radius-2 bg-surface-container';
    node.style.maxWidth = '80%';
    node.style.marginInlineStart = own ? 'auto' : '0';
    node.textContent = entry.text;
    return node;
  };
  feed.setItems({items: entries, options: {hasMore: false}});
};

initialize();
