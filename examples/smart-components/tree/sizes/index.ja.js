customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-sizes]').forEach((tree) => {
    tree.items = [
      {label: 'カタログ', open: true, children: [
        {label: '茶', open: true, children: [{label: '緑', kind: 'page'}, {label: '赤い', kind: 'page'}]},
        {label: '調理器具', kind: 'page'},
      ]},
      {label: '配送', kind: 'page'},
    ];
  });
});
