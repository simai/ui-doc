customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-sizes]').forEach((tree) => {
    tree.items = [
      {label: 'Catálogo', open: true, children: [
        {label: 'Té', open: true, children: [{label: 'Verde', kind: 'page'}, {label: 'Rojo', kind: 'page'}]},
        {label: 'Utensilios', kind: 'page'},
      ]},
      {label: 'Envío', kind: 'page'},
    ];
  });
});
