// Ein Menü, vier Schaltflächen. Jede öffnet es über toggleFor() auf ihrer zugehörigen Seite.
document.querySelectorAll('[data-context-menu-demo="open-side"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const menu = demo.querySelector('sf-menu-context');
  menu.entries = [
    {id: 'open', text: 'Öffnen der Bestellung', icon: 'open_in_new'},
    {id: 'print', text: 'Drucken', icon: 'print', shortcut: 'Ctrl+P'},
    {type: 'separator'},
    {id: 'cancel', text: 'Bestellung abgeben', icon: 'block', danger: true},
  ];
  demo.querySelectorAll('[data-side]').forEach((anchor) => {
    anchor.addEventListener('click', () => menu.toggleFor({anchor, options: {side: anchor.dataset.side}}));
  });
});
