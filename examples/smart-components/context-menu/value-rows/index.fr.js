// Ce menu associe deux commandes à deux réglages modifiables sur place.
document.querySelectorAll('[data-context-menu-demo="value-rows"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  menu.entries = [
    {id: 'print', text: 'Imprimer', icon: 'print', shortcut: 'Ctrl+P'},
    {id: 'export', text: 'Télécharger PDF', icon: 'download'},
    {type: 'separator'},
    {type: 'switch', id: 'wrap', text: 'Renvoyer à la ligne', icon: 'wrap_text', value: true},
    {type: 'range', id: 'zoom', text: 'Zoom', icon: 'zoom_in', value: 100, min: 50, max: 200, step: 10, unit: '%'},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
});
