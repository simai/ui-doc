// Untermenüs öffnen sich im selben Bedienfeld. Der Kopf führt eine Ebene zurück.
document.querySelectorAll('[data-context-menu-demo="drill"]').forEach((demo) => {
  if (demo.dataset.exampleReady === 'true') return;
  demo.dataset.exampleReady = 'true';
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const state = {sort: 'date', group: 'none'};
  const sorts = [['date', 'Nach Änderungsdatum'], ['name', 'Nach Namen'], ['size', 'Die Dateigröße von großer bis klein']];
  const groups = [['none', 'Ohne Gruppen'], ['type', 'nach Typ'], ['owner', 'Nach dem Besitzer']];
  const render = () => {
    menu.entries = [
      {id: 'sort', text: 'Sortierung', icon: 'sort', value: sorts.find(([id]) => id === state.sort)[1], submenu:
        sorts.map(([id, text]) => ({id: `sort:${id}`, text, kind: 'radio', checked: state.sort === id}))},
      {id: 'group', text: 'Gruppe', icon: 'view_agenda', value: groups.find(([id]) => id === state.group)[1], submenu:
        groups.map(([id, text]) => ({id: `group:${id}`, text, kind: 'radio', checked: state.group === id}))},
      {type: 'separator'},
      {id: 'reset', text: 'Rückkehr nach der Stille', icon: 'restart_alt'},
    ];
  };
  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const [key, value] = event.detail.id.split(':');
    if (value) state[key] = value;
    if (event.detail.id === 'reset') Object.assign(state, {sort: 'date', group: 'none'});
    render();
  });
});
