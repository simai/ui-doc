document.querySelectorAll('[data-context-menu-demo="profile"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');

  menu.entries = [
    {type: 'header', text: 'Anne Moreau', caption: ['anna@example.com', 'Administrateur']},
    {type: 'separator'},
    {type: 'choice', id: 'theme', text: 'Thème', options: [
      {id: 'light', text: 'Clair', icon: 'light_mode', checked: true},
      {id: 'dark', text: 'Sombre', icon: 'dark_mode'},
      {id: 'system', text: 'Comme sur l’appareil', icon: 'contrast'},
    ]},
    {id: 'language', text: 'Langue', icon: 'translate', value: 'Français',
      search: {placeholder: 'Rechercher une langue', empty: 'Aucun résultat'},
      submenu: [
        {id: 'es', text: 'Español', caption: 'Espagnol', kind: 'radio', lang: 'es'},
        {id: 'en', text: 'English', caption: 'Anglais', kind: 'radio', lang: 'en'},
        {id: 'de', text: 'Deutsch', caption: 'Allemand', kind: 'radio', lang: 'de'},
        {id: 'fr', text: 'Français', caption: 'Français', kind: 'radio', checked: true, lang: 'fr'},
      ]},
    {type: 'separator'},
    {type: 'note', text: 'Les préférences sont enregistrées dans ce navigateur.'},
    {id: 'sign-out', text: 'Se déconnecter', icon: 'logout', danger: true},
  ];

  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, group} = event.detail;
    result.textContent = group ? `Thème: ${id}.` : `Entrée sélectionnée ${id}.`;
  });
});
