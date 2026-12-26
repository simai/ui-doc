document.querySelectorAll('[data-context-menu-demo="standard"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const state = {lang: 'lang:ru', pinned: false};

  const render = () => {
    menu.entries = [
      {type: 'heading', text: 'Página'},
      {id: 'rename', text: 'Cambiar nombre', icon: 'edit', shortcut: 'F2'},
      {id: 'lang', text: 'Idioma', icon: 'translate', value: state.lang === 'lang:ru' ? 'Ruso' : 'English', submenu: [
        {id: 'lang:ru', text: 'Ruso', kind: 'radio', checked: state.lang === 'lang:ru'},
        {id: 'lang:en', text: 'English', kind: 'radio', checked: state.lang === 'lang:en', lang: 'en'},
      ]},
      {id: 'pin', text: 'Fijar', icon: 'push_pin', kind: 'check', checked: state.pinned},
      {type: 'separator'},
      {id: 'archive', text: 'Archivar', icon: 'archive', danger: true, caption: 'Puede devolverse'},
    ];
  };

  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, checked} = event.detail;
    if (id === 'pin') state.pinned = checked;
    if (id.startsWith('lang:')) state.lang = id;
    render();
    result.textContent = `Opción seleccionada ${id}.`;
  });
});
