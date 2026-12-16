// group-by="key"는 각 행의 group을 기준으로 묶고 groups의 순서를 따릅니다.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-key');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.groups = [{key: 'docs', text: '문서'}, {key: 'images', text: '이미지'}];
  list.setItems({items: [
    {id: 'f1', text: '보고서.pdf', supporting: '1,2 MB', icon: 'description', group: 'docs'},
    {id: 'f2', text: '로고.svg', supporting: '14 KB', icon: 'image', group: 'images'},
    {id: 'f3', text: '계약서.docx', supporting: '86 KB', icon: 'description', group: 'docs'},
  ], options: {hasMore: false}});
};

initialize();
