// group-by — "key" مجموعات حسب مجموعة كل صف، بترتيب المجموعات.
const initialize = async () => {
  await customElements.whenDefined('sf-list');
  const list = document.querySelector('#list-group-key');
  if (!list || list.dataset.exampleReady === 'true') return;
  list.dataset.exampleReady = 'true';
  list.groups = [{key: 'docs', text: 'المستندات'}, {key: 'images', text: 'الصور'}];
  list.setItems({items: [
    {id: 'f1', text: 'تقرير.pdf', supporting: '1,2 ميغابايت', icon: 'description', group: 'docs'},
    {id: 'f2', text: 'شعار.svg', supporting: '14 كيلوبايت', icon: 'image', group: 'images'},
    {id: 'f3', text: 'العقد.docx', supporting: '86 كيلوبايت', icon: 'description', group: 'docs'},
  ], options: {hasMore: false}});
};

initialize();
