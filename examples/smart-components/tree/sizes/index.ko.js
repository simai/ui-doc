customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-sizes]').forEach((tree) => {
    tree.items = [
      {label: '카탈로그', open: true, children: [
        {label: '차', open: true, children: [{label: '녹색', kind: 'page'}, {label: '빨간', kind: 'page'}]},
        {label: '식기', kind: 'page'},
      ]},
      {label: '배송', kind: 'page'},
    ];
  });
});
