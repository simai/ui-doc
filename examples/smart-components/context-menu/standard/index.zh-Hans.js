document.querySelectorAll('[data-context-menu-demo="standard"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const state = {lang: 'lang:zh-hans', pinned: false};

  const render = () => {
    menu.entries = [
      {type: 'heading', text: '页面'},
      {id: 'rename', text: '重命名', icon: 'edit', shortcut: 'F2'},
      {id: 'lang', text: '语言', icon: 'translate', value: state.lang === 'lang:zh-hans' ? '简体中文' : 'English', submenu: [
        {id: 'lang:zh-hans', text: '简体中文', kind: 'radio', checked: state.lang === 'lang:zh-hans'},
        {id: 'lang:en', text: 'English', kind: 'radio', checked: state.lang === 'lang:en', lang: 'en'},
      ]},
      {id: 'pin', text: '置顶', icon: 'push_pin', kind: 'check', checked: state.pinned},
      {type: 'separator'},
      {id: 'archive', text: '归档', icon: 'archive', danger: true, caption: '可以恢复'},
    ];
  };

  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, checked} = event.detail;
    if (id === 'pin') state.pinned = checked;
    if (id.startsWith('lang:')) state.lang = id;
    render();
    result.textContent = `已选择菜单项 ${id}。`;
  });
});
