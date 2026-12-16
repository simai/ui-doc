// Das Symbol ergibt sich zuerst aus icon, dann aus kind, der Dateiendung und schließlich aus Ordner oder Datei.
customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-icons]').forEach((tree) => {
    tree.items = [
      {label: 'Dokumente', open: true, children: [
        {label: 'Vertrag.pdf'},
        {label: 'Kostenplan.xlsx'},
        {label: 'Startseite', kind: 'page'},
      ]},
      {label: 'Medien', open: true, children: [
        {label: 'Titelbild.png'},
        {label: 'Video.mp4'},
      ]},
      {label: 'Vorlagen', kind: 'folder'},
      {label: 'settings.json'},
    ];
  });
});
