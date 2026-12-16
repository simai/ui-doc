// Per scegliere l’icona di tipo il componente esamina, in ordine, icon, kind e l’estensione del nome. In mancanza di questi dati usa l’icona di cartella o di file.
customElements.whenDefined('sf-tree').then(() => {
  document.querySelectorAll('[data-tree-icons]').forEach((tree) => {
    tree.items = [
      {label: 'Documenti', open: true, children: [
        {label: 'Contratto.pdf'},
        {label: 'Preventivo.xlsx'},
        {label: 'Home', kind: 'page'},
      ]},
      {label: 'Media', open: true, children: [
        {label: 'Copertina.png'},
        {label: 'Filmato.mp4'},
      ]},
      {label: 'Modelli', kind: 'folder'},
      {label: 'settings.json'},
    ];
  });
});
