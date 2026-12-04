document.querySelectorAll('[data-context-menu-demo="profile"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');

  menu.entries = [
    {type: 'header', text: 'Ana Braga', caption: ['anna@example.com', 'Administrador']},
    {type: 'separator'},
    {type: 'choice', id: 'theme', text: 'Tema', options: [
      {id: 'light', text: 'Claro', icon: 'light_mode', checked: true},
      {id: 'dark', text: 'Escuro', icon: 'dark_mode'},
      {id: 'system', text: 'Usar tema do sistema', icon: 'contrast'},
    ]},
    {id: 'language', text: 'Idioma', icon: 'translate', value: 'Português (Brasil)',
      search: {placeholder: 'Encontrar idioma', empty: 'Nenhum resultado'},
      submenu: [
        {id: 'pt-BR', text: 'Português (Brasil)', caption: 'Português (Brasil)', kind: 'radio', checked: true, lang: 'pt-BR'},
        {id: 'en', text: 'English', caption: 'English', kind: 'radio', lang: 'en'},
        {id: 'de', text: 'Deutsch', caption: 'German', kind: 'radio', lang: 'de'},
        {id: 'fr', text: 'Français', caption: 'French', kind: 'radio', lang: 'fr'},
      ]},
    {type: 'separator'},
    {type: 'note', text: 'As configurações são salvas no navegador.'},
    {id: 'sign-out', text: 'Sair', icon: 'logout', danger: true},
  ];

  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, group} = event.detail;
    result.textContent = group ? `Tema: ${id}.` : `Ponto selecionado ${id}.`;
  });
});
