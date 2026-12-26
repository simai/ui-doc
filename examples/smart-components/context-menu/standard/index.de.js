document.querySelectorAll('[data-context-menu-demo="standard"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const state = {lang: 'lang:ru', pinned: false};

  const render = () => {
    menu.entries = [
      {type: 'heading', text: 'Seite'},
      {id: 'rename', text: 'Umbenennen', icon: 'edit', shortcut: 'F2'},
      {id: 'lang', text: 'Sprache', icon: 'translate', value: state.lang === 'lang:ru' ? 'Russisch' : 'English', submenu: [
        {id: 'lang:ru', text: 'Russisch', kind: 'radio', checked: state.lang === 'lang:ru'},
        {id: 'lang:en', text: 'English', kind: 'radio', checked: state.lang === 'lang:en', lang: 'en'},
      ]},
      {id: 'pin', text: 'Festung', icon: 'push_pin', kind: 'check', checked: state.pinned},
      {type: 'separator'},
      {id: 'archive', text: 'Archivieren', icon: 'archive', danger: true, caption: 'kann zurückgegeben werden'},
    ];
  };

  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, checked} = event.detail;
    if (id === 'pin') state.pinned = checked;
    if (id.startsWith('lang:')) state.lang = id;
    render();
    result.textContent = `Auswähltes Punkt ${id}.`;
  });
});
