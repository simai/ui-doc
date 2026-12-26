customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-sizes]').forEach((tree) => {
    tree.items = [
      {label: 'Catalogo', open: true, children: [
        {label: 'Tè', open: true, children: [{label: 'Verde', kind: 'page'}, {label: 'Rosso', kind: 'page'}]},
        {label: 'Stoviglie', kind: 'page'},
      ]},
      {label: 'Consegna', kind: 'page'},
    ];
  });
});
