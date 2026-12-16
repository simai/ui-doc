// 레코드 헤더에는 이동 경로, 외부로 이동하는 링크 하나, 나머지 동작의 ‘⋯’ 메뉴를 둡니다. 정보 카드는 한 섹션 단위로 편집합니다. 기록은 넓은 화면에서 옆에, 좁은 화면에서 아래에 배치합니다.
const initialize = async () => {
  await Promise.all(['sf-menu-context', 'sf-button-icon'].map((tag) => customElements.whenDefined(tag)));
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  menu.entries = [
    {id: 'copy', text: '주소 복사하기', icon: 'content_copy'},
    {id: 'stop', text: '중지', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: '사이트 삭제', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    docara.example.log('sf-menu-context-select', {id: event.detail.id});
  });
};

initialize();
