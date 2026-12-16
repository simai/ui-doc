// group-by="key" groups by each row's group, in the order of groups.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-key');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.groups = [{key: 'docs', text: 'Documents'}, {key: 'images', text: 'Images'}];
  list.setItems({items: [
    {id: 'f1', text: 'Report.pdf', supporting: '1.2 MB', icon: 'description', group: 'docs'},
    {id: 'f2', text: 'Logo.svg', supporting: '14 KB', icon: 'image', group: 'images'},
    {id: 'f3', text: 'Contract.docx', supporting: '86 KB', icon: 'description', group: 'docs'},
  ], options: {hasMore: false}});
};

initialize();
