customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-sizes]').forEach((tree) => {
    tree.items = [
      {label: 'Katalog', open: true, children: [
        {label: 'Tee', open: true, children: [{label: 'Grün', kind: 'page'}, {label: 'Rot', kind: 'page'}]},
        {label: 'Kochgeschirr', kind: 'page'},
      ]},
      {label: 'Lieferung', kind: 'page'},
    ];
  });
});
