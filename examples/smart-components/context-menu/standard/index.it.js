document.querySelectorAll('[data-context-menu-demo="standard"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const state = {lang: 'lang:it', pinned: false};

  const render = () => {
    menu.entries = [
      {type: 'heading', text: 'Pagina'},
      {id: 'rename', text: 'Rinomina', icon: 'edit', shortcut: 'F2'},
      {id: 'lang', text: 'Lingua', icon: 'translate', value: state.lang === 'lang:it' ? 'Italiano' : 'English', submenu: [
        {id: 'lang:it', text: 'Italiano', kind: 'radio', checked: state.lang === 'lang:it'},
        {id: 'lang:en', text: 'English', kind: 'radio', checked: state.lang === 'lang:en', lang: 'en'},
      ]},
      {id: 'pin', text: 'Fissa', icon: 'push_pin', kind: 'check', checked: state.pinned},
      {type: 'separator'},
      {id: 'archive', text: 'Archivia', icon: 'archive', danger: true, caption: 'Puoi ripristinare la pagina.'},
    ];
  };

  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, checked} = event.detail;
    if (id === 'pin') state.pinned = checked;
    if (id.startsWith('lang:')) state.lang = id;
    render();
    result.textContent = `Voce selezionata: ${id}.`;
  });
});
