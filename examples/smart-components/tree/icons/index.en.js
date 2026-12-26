// The type icon comes from icon, then kind, then the name's extension, then folder or file.
customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-icons]').forEach((tree) => {
    tree.items = [
      {label: 'Documents', open: true, children: [
        {label: 'Contract.pdf'},
        {label: 'Estimate.xlsx'},
        {label: 'Home', kind: 'page'},
      ]},
      {label: 'Media', open: true, children: [
        {label: 'Cover.png'},
        {label: 'Video.mp4'},
      ]},
      {label: 'Templates', kind: 'folder'},
      {label: 'settings.json'},
    ];
  });
});
