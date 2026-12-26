document.querySelectorAll('[data-context-menu-demo="profile"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');

  menu.entries = [
    {type: 'header', text: 'Anna Berger', caption: ['anna@example.com', 'Administrator']},
    {type: 'separator'},
    {type: 'choice', id: 'theme', text: 'Farbschema', options: [
      {id: 'light', text: 'Lichtlich', icon: 'light_mode', checked: true},
      {id: 'dark', text: 'Dunkel', icon: 'dark_mode'},
      {id: 'system', text: 'Wie im System', icon: 'contrast'},
    ]},
    {id: 'language', text: 'Sprache', icon: 'translate', value: 'Russisch',
      search: {placeholder: 'Sprache finden', empty: 'Nichts gefunden'},
      submenu: [
        {id: 'ru', text: 'Russisch', caption: 'Russian', kind: 'radio', checked: true, lang: 'ru'},
        {id: 'en', text: 'English', caption: 'English', kind: 'radio', lang: 'en'},
        {id: 'de', text: 'Deutsch', caption: 'German', kind: 'radio', lang: 'de'},
        {id: 'fr', text: 'Français', caption: 'French', kind: 'radio', lang: 'fr'},
      ]},
    {type: 'separator'},
    {type: 'note', text: 'Die Einstellungen werden in diesem Browser gespeichert.'},
    {id: 'sign-out', text: 'Abmelden', icon: 'logout', danger: true},
  ];

  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, group} = event.detail;
    result.textContent = group ? `Farbschema: ${id}.` : `Auswähltes Punkt ${id}.`;
  });
});
