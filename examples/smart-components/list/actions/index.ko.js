// 전체 목록이 행 작업 메뉴 하나를 공유합니다. 페이지가 삭제된 행을 제거합니다.
const initializeActionsExample = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-actions');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.actions = [
    {id: 'download', text: '다운로드', icon: 'download'},
    {id: 'share', text: '공유', icon: 'share'},
    {id: 'delete', text: '삭제', icon: 'delete', destructive: true},
  ];
  list.setItems({items: [
    {id: 'f1', text: '가격표.xlsx', supporting: '48 KB', icon: 'description'},
    {id: 'f2', text: '공급 계약서.pdf', supporting: '1,2 MB', icon: 'description'},
    {id: 'f3', text: '창고 사진.jpg', supporting: '3,4 MB', icon: 'image'},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-apply', (event) => {
    if (event.detail.action === 'delete') event.detail.ids.forEach((id) => list.detach(id));
  });
};

initializeActionsExample();
