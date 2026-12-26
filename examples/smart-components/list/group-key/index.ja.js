// group-by="key" は、各行のグループを順にグループ分けします。
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-key');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.groups = [{key: 'docs', text: 'ドキュメント'}, {key: 'images', text: '画像'}];
  list.setItems({items: [
    {id: 'f1', text: 'レポート.pdf', supporting: '1.2 MB', icon: 'description', group: 'docs'},
    {id: 'f2', text: 'ロゴ.svg', supporting: '14 KB', icon: 'image', group: 'images'},
    {id: 'f3', text: '契約.docx', supporting: '86 KB', icon: 'description', group: 'docs'},
  ], options: {hasMore: false}});
};

initialize();
