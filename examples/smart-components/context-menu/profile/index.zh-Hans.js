document.querySelectorAll('[data-context-menu-demo="profile"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');

  menu.entries = [
    {type: 'header', text: '林晓', caption: ['anna@example.com', '管理员']},
    {type: 'separator'},
    {type: 'choice', id: 'theme', text: '主题', options: [
      {id: 'light', text: '浅色', icon: 'light_mode', checked: true},
      {id: 'dark', text: '深色', icon: 'dark_mode'},
      {id: 'system', text: '跟随系统', icon: 'contrast'},
    ]},
    {id: 'language', text: '语言', icon: 'translate', value: '简体中文',
      search: {placeholder: '搜索语言', empty: '未找到结果'},
      submenu: [
        {id: 'zh-hans', text: '简体中文', caption: '中文', kind: 'radio', checked: true, lang: 'zh-hans'},
        {id: 'en', text: 'English', caption: '英语', kind: 'radio', lang: 'en'},
        {id: 'de', text: 'Deutsch', caption: '德语', kind: 'radio', lang: 'de'},
        {id: 'fr', text: 'Français', caption: '法语', kind: 'radio', lang: 'fr'},
      ]},
    {type: 'separator'},
    {type: 'note', text: '设置将保存在当前浏览器中。'},
    {id: 'sign-out', text: '退出登录', icon: 'logout', danger: true},
  ];

  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, group} = event.detail;
    result.textContent = group ? `主题：${id}。` : `已选择菜单项 ${id}。`;
  });
});
