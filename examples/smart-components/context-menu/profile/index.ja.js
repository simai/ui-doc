document.querySelectorAll('[data-context-menu-demo="profile"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');

  menu.entries = [
    {type: 'header', text: '青木 花', caption: ['anna@example.com', '管理者']},
    {type: 'separator'},
    {type: 'choice', id: 'theme', text: 'テーマ', options: [
      {id: 'light', text: 'ライト', icon: 'light_mode', checked: true},
      {id: 'dark', text: 'ダーク', icon: 'dark_mode'},
      {id: 'system', text: 'システム設定に合わせる', icon: 'contrast'},
    ]},
    {id: 'language', text: '言語', icon: 'translate', value: '日本語',
      search: {placeholder: '言語を検索する', empty: '見つかりませんでした'},
      submenu: [
        {id: 'ja', text: '日本語', caption: 'Russian', kind: 'radio', checked: true, lang: 'ja'},
        {id: 'en', text: 'English', caption: 'English', kind: 'radio', lang: 'en'},
        {id: 'de', text: 'Deutsch', caption: 'German', kind: 'radio', lang: 'de'},
        {id: 'fr', text: 'Français', caption: 'French', kind: 'radio', lang: 'fr'},
      ]},
    {type: 'separator'},
    {type: 'note', text: 'このブラウザで設定が保存されます。'},
    {id: 'sign-out', text: 'ログアウト', icon: 'logout', danger: true},
  ];

  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, group} = event.detail;
    result.textContent = group ? `テーマ: ${id}.` : `ポイントが選ばれました ${id}.`;
  });
});
