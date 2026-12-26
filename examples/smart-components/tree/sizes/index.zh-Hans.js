customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-sizes]').forEach((tree) => {
    tree.items = [
      {label: '商品目录', open: true, children: [
        {label: '茶叶', open: true, children: [{label: '绿茶', kind: 'page'}, {label: '红茶', kind: 'page'}]},
        {label: '厨具', kind: 'page'},
      ]},
      {label: '配送', kind: 'page'},
    ];
  });
});
