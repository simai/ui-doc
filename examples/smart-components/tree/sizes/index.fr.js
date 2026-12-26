customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-sizes]').forEach((tree) => {
    tree.items = [
      {label: 'Catalogue', open: true, children: [
        {label: 'Thé', open: true, children: [{label: 'Vert', kind: 'page'}, {label: 'Rouge', kind: 'page'}]},
        {label: 'Vaisselle', kind: 'page'},
      ]},
      {label: 'Livraison', kind: 'page'},
    ];
  });
});
