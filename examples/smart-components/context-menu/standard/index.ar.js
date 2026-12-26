document.querySelectorAll('[data-context-menu-demo="standard"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');
  const state = {lang: 'lang:ru', pinned: false};

  const render = () => {
    menu.entries = [
      {type: 'heading', text: 'الصفحة'},
      {id: 'rename', text: 'إعادة تسمية', icon: 'edit', shortcut: 'F2'},
      {id: 'lang', text: 'اللغة', icon: 'translate', value: state.lang === 'lang:ru' ? 'الروسية' : 'English', submenu: [
        {id: 'lang:ru', text: 'الروسية', kind: 'radio', checked: state.lang === 'lang:ru'},
        {id: 'lang:en', text: 'English', kind: 'radio', checked: state.lang === 'lang:en', lang: 'en'},
      ]},
      {id: 'pin', text: 'دبوس', icon: 'push_pin', kind: 'check', checked: state.pinned},
      {type: 'separator'},
      {id: 'archive', text: 'نقل إلى الأرشيف', icon: 'archive', danger: true, caption: 'يمكن استعادتها'},
    ];
  };

  render();
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, checked} = event.detail;
    if (id === 'pin') state.pinned = checked;
    if (id.startsWith('lang:')) state.lang = id;
    render();
    result.textContent = `عنصر مختار ${id}.`;
  });
});
