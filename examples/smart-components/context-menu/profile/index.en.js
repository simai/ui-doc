document.querySelectorAll('[data-context-menu-demo="profile"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');

  menu.entries = [
    {type: 'header', text: 'Anna Belova', caption: ['anna@example.com', 'Administrator']},
    {type: 'separator'},
    {type: 'choice', id: 'theme', text: 'Theme', options: [
      {id: 'light', text: 'Light', icon: 'light_mode', checked: true},
      {id: 'dark', text: 'Dark', icon: 'dark_mode'},
      {id: 'system', text: 'Use system setting', icon: 'contrast'},
    ]},
    {id: 'language', text: 'Language', icon: 'translate', value: 'English',
      search: {placeholder: 'Find a language', empty: 'No results found'},
      submenu: [
        {id: 'ru', text: 'Russian', caption: 'Russian', kind: 'radio', lang: 'ru'},
        {id: 'en', text: 'English', caption: 'English', kind: 'radio', checked: true, lang: 'en'},
        {id: 'de', text: 'Deutsch', caption: 'German', kind: 'radio', lang: 'de'},
        {id: 'fr', text: 'Français', caption: 'French', kind: 'radio', lang: 'fr'},
      ]},
    {type: 'separator'},
    {type: 'note', text: 'Settings are saved in this browser.'},
    {id: 'sign-out', text: 'Sign out', icon: 'logout', danger: true},
  ];

  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, group} = event.detail;
    result.textContent = group ? `Theme: ${id}.` : `Selected item ${id}.`;
  });
});
