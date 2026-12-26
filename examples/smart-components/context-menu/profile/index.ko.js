document.querySelectorAll('[data-context-menu-demo="profile"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');

  menu.entries = [
    {type: 'header', text: '안나 벨로바', caption: ['anna@example.com', '관리자']},
    {type: 'separator'},
    {type: 'choice', id: 'theme', text: '테마', options: [
      {id: 'light', text: '밝게', icon: 'light_mode', checked: true},
      {id: 'dark', text: '어둡게', icon: 'dark_mode'},
      {id: 'system', text: '시스템 설정 따르기', icon: 'contrast'},
    ]},
    {id: 'language', text: '언어', icon: 'translate', value: '러시아어',
      search: {placeholder: '언어를 찾다', empty: '검색 결과가 없습니다'},
      submenu: [
        {id: 'ru', text: '러시아어', caption: 'Russian', kind: 'radio', checked: true, lang: 'ru'},
        {id: 'en', text: 'English', caption: 'English', kind: 'radio', lang: 'en'},
        {id: 'de', text: 'Deutsch', caption: 'German', kind: 'radio', lang: 'de'},
        {id: 'fr', text: 'Français', caption: 'French', kind: 'radio', lang: 'fr'},
      ]},
    {type: 'separator'},
    {type: 'note', text: '이 브라우저에서 설정이 저장됩니다..'},
    {id: 'sign-out', text: '로그아웃', icon: 'logout', danger: true},
  ];

  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, group} = event.detail;
    result.textContent = group ? `테마: ${id}.` : `선택한 항목 ${id}.`;
  });
});
