document.querySelectorAll('[data-context-menu-demo="profile"]').forEach((demo) => {
  const anchor = demo.querySelector('[data-menu-anchor]');
  const menu = demo.querySelector('sf-menu-context');
  const result = demo.querySelector('[data-menu-result]');

  menu.entries = [
    {type: 'header', text: 'ليلى بدر', caption: ['anna@example.com', 'مدير البرنامج']},
    {type: 'separator'},
    {type: 'choice', id: 'theme', text: 'السمة', options: [
      {id: 'light', text: 'فاتحة', icon: 'light_mode', checked: true},
      {id: 'dark', text: 'داكنة', icon: 'dark_mode'},
      {id: 'system', text: 'استخدام إعداد النظام', icon: 'contrast'},
    ]},
    {id: 'language', text: 'اللغة', icon: 'translate', value: 'الروسية',
      search: {placeholder: 'ابحث عن لغة', empty: 'لا توجد نتائج'},
      submenu: [
        {id: 'ru', text: 'الروسية', caption: 'Russian', kind: 'radio', checked: true, lang: 'ru'},
        {id: 'en', text: 'English', caption: 'English', kind: 'radio', lang: 'en'},
        {id: 'de', text: 'Deutsch', caption: 'German', kind: 'radio', lang: 'de'},
        {id: 'fr', text: 'Français', caption: 'French', kind: 'radio', lang: 'fr'},
      ]},
    {type: 'separator'},
    {type: 'note', text: 'الإعدادات محفوظة في هذا المتصفح.'},
    {id: 'sign-out', text: 'تسجيل الخروج', icon: 'logout', danger: true},
  ];

  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id, group} = event.detail;
    result.textContent = group ? `السمة: ${id}.` : `عنصر مختار ${id}.`;
  });
});
