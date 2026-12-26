document.querySelectorAll('[data-context-menu-demo="standard"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const state = {lang: 'lang:pt-BR', pinned: false};

  const render = () => {
    menu.entries = [
      {type: 'heading', text: 'Página'},
      {id: 'rename', text: 'Renomear', icon: 'edit', shortcut: 'F2'},
      {id: 'lang', text: 'Idioma', icon: 'translate', value: state.lang === 'lang:pt-BR' ? 'Português (Brasil)' : 'English', submenu: [
        {id: 'lang:pt-BR', text: 'Português (Brasil)', kind: 'radio', checked: state.lang === 'lang:pt-BR'},
        {id: 'lang:en', text: 'English', kind: 'radio', checked: state.lang === 'lang:en', lang: 'en'},
      ]},
      {id: 'pin', text: 'Fixar', icon: 'push_pin', kind: 'check', checked: state.pinned},
      {type: 'separator'},
      {id: 'archive', text: 'Arquivar', icon: 'archive', danger: true, caption: 'Pode ser devolvido'},
    ];
  };

  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, checked} = event.detail;
    if (id === 'pin') state.pinned = checked;
    if (id.startsWith('lang:')) state.lang = id;
    render();
    result.textContent = `Ponto selecionado ${id}.`;
  });
});
