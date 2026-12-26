customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-sizes]').forEach((tree) => {
    tree.items = [
      {label: 'Catalog', open: true, children: [
        {label: 'Tea', open: true, children: [{label: 'Green', kind: 'page'}, {label: 'Red', kind: 'page'}]},
        {label: 'Cookware', kind: 'page'},
      ]},
      {label: 'Delivery', kind: 'page'},
    ];
  });
});
