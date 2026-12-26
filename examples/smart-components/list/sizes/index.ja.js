// サイズラダーの3段階で同じ行が表示されます。
const rows = [
  {id: 's1', text: '招待状', supporting: 'テンプレート', icon: 'mail'},
  {id: 's2', text: 'カウント', supporting: 'テンプレート', icon: 'receipt'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list');
  for (const list of document.querySelectorAll('[data-list-sizes-example]')) {
    if (list.dataset.exampleReady === 'true') continue;
    list.dataset.exampleReady = 'true';
    list.setItems({items: rows, options: {hasMore: false}});
  }
};

initialize();
