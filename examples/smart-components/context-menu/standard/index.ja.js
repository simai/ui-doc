document.querySelectorAll('[data-context-menu-demo="standard"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const state = {lang: 'lang:ru', pinned: false};

  const render = () => {
    menu.entries = [
      {type: 'heading', text: 'ページ'},
      {id: 'rename', text: '名前を変更する', icon: 'edit', shortcut: 'F2'},
      {id: 'lang', text: '言語', icon: 'translate', value: state.lang === 'lang:ru' ? 'ロシア語' : 'English', submenu: [
        {id: 'lang:ru', text: 'ロシア語', kind: 'radio', checked: state.lang === 'lang:ru'},
        {id: 'lang:en', text: 'English', kind: 'radio', checked: state.lang === 'lang:en', lang: 'en'},
      ]},
      {id: 'pin', text: '固定する', icon: 'push_pin', kind: 'check', checked: state.pinned},
      {type: 'separator'},
      {id: 'archive', text: 'アーカイブに', icon: 'archive', danger: true, caption: '返すことができます'},
    ];
  };

  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, checked} = event.detail;
    if (id === 'pin') state.pinned = checked;
    if (id.startsWith('lang:')) state.lang = id;
    render();
    result.textContent = `ポイントが選ばれました ${id}.`;
  });
});
