// Le stesse righe nei tre livelli di dimensione.
const rows = [
  {id: 's1', text: 'E-mail di invito', supporting: 'Template', icon: 'mail'},
  {id: 's2', text: 'La fattura', supporting: 'Template', icon: 'receipt'},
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
