// تفتح الصورة الرمزية قائمة بالأشياء الخاصة بالشخص: من الذي تم تسجيل الدخول ، والملف الشخصي ، والإشعارات ، والموضوع ، و sign-out الماضي ، بصرف النظر عن الباقي.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="signed-in"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-avatar', 'sf-menu-context'].map((tag) => customElements.whenDefined(tag)));
  const anchor = root.querySelector('[data-user-anchor]');
  const menu = root.querySelector('sf-menu-context');
  const result = root.querySelector('[data-user-result]');
  const themes = {system: 'استخدام إعداد النظام', light: 'فاتحة', dark: 'داكنة'};
  const preference = () => window.SF?.Loader?.themePreference ?? 'system';

  const render = () => {
    menu.entries = [
      {type: 'heading', text: 'ليلى بدر · anna@example.com'},
      {id: 'profile', text: 'الملف الشخصي', icon: 'person'},
      {id: 'notifications', text: 'الإشعارات', icon: 'notifications', value: '3'},
      {id: 'theme', text: 'السمة', icon: 'contrast', value: themes[preference()], submenu: Object.entries(themes).map(([id, text]) => (
        {id: `theme:${id}`, text, kind: 'radio', checked: preference() === id}
      ))},
      {id: 'settings', text: 'الإعدادات', icon: 'settings'},
      {type: 'separator'},
      {id: 'sign-out', text: 'تسجيل الخروج', icon: 'logout'},
    ];
  };

  render();
  anchor.addEventListener('click', () => menu.toggleFor(anchor, {align: 'start'}));
  anchor.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); menu.toggleFor(anchor); }
  });
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id} = event.detail;
    if (id.startsWith('theme:')) SF.Loader?.setTheme(id.slice(6));
    result.textContent = id === 'sign-out' ? 'تُنهي الصفحة جلسة المستخدم وتعرض زرّ «تسجيل الدخول».' : `عنصر مختار ${id.startsWith('theme:') ? themes[id.slice(6)] : menu.entries.find(entry => entry.id === id)?.text ?? id}.`;
  });
  window.addEventListener('sf-theme-change', render);
};

initialize();
