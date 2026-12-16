document.querySelectorAll('[data-context-menu-demo="profile"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');

  menu.entries = [
    {type: 'header', text: 'Anna Bianchi', caption: ['anna@example.com', 'Amministratore']},
    {type: 'separator'},
    {type: 'choice', id: 'theme', text: 'Tema', options: [
      {id: 'light', text: 'Chiaro', icon: 'light_mode', checked: true},
      {id: 'dark', text: 'Scuro', icon: 'dark_mode'},
      {id: 'system', text: 'Di sistema', icon: 'contrast'},
    ]},
    {id: 'language', text: 'Lingua', icon: 'translate', value: 'Italiano',
      search: {placeholder: 'Cerca lingua', empty: 'Nessun risultato'},
      submenu: [
        {id: 'it', text: 'Italiano', caption: 'Italiano', kind: 'radio', checked: true, lang: 'it'},
        {id: 'en', text: 'English', caption: 'Inglese', kind: 'radio', lang: 'en'},
        {id: 'de', text: 'Deutsch', caption: 'Tedesco', kind: 'radio', lang: 'de'},
        {id: 'fr', text: 'Français', caption: 'Francese', kind: 'radio', lang: 'fr'},
      ]},
    {type: 'separator'},
    {type: 'note', text: 'Le impostazioni vengono salvate in questo browser.'},
    {id: 'sign-out', text: 'Esci', icon: 'logout', danger: true},
  ];

  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, group} = event.detail;
    result.textContent = group ? `Tema: ${id}.` : `Voce selezionata: ${id}.`;
  });
});
