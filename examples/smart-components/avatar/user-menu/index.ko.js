// 아바타를 누르면 로그인한 계정, 프로필, 알림, 테마가 있는 개인 메뉴를 엽니다. 로그아웃은 마지막에 분리해서 표시합니다.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="signed-in"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-avatar', 'sf-menu-context'].map((tag) => customElements.whenDefined(tag)));
  const anchor = root.querySelector('[data-user-anchor]');
  const menu = root.querySelector('sf-menu-context');
  const result = root.querySelector('[data-user-result]');
  const themes = {system: '시스템 설정 따르기', light: '밝게', dark: '어둡게'};
  const preference = () => window.SF?.Loader?.themePreference ?? 'system';

  const render = () => {
    menu.entries = [
      {type: 'heading', text: '안나 벨로바 · anna@example.com'},
      {id: 'profile', text: '프로필', icon: 'person'},
      {id: 'notifications', text: '알림', icon: 'notifications', value: '3'},
      {id: 'theme', text: '테마', icon: 'contrast', value: themes[preference()], submenu: Object.entries(themes).map(([id, text]) => (
        {id: `theme:${id}`, text, kind: 'radio', checked: preference() === id}
      ))},
      {id: 'settings', text: '설정', icon: 'settings'},
      {type: 'separator'},
      {id: 'sign-out', text: '로그아웃', icon: 'logout'},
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
    result.textContent = id === 'sign-out' ? '로그아웃하면 페이지에 로그인 버튼이 나타납니다.' : `선택한 항목 ${id.startsWith('theme:') ? themes[id.slice(6)] : menu.entries.find(entry => entry.id === id)?.text ?? id}.`;
  });
  window.addEventListener('sf-theme-change', render);
};

initialize();
