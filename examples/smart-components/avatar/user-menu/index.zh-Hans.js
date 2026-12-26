document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-avatar').then(() => {
  SF.language.register('sf-avatar', 'zh-Hans', {
    "aria-label": "头像",
    "status-online": "在线",
    "status-away": "离开",
    "status-offline": "离线"
  });
});

customElements.whenDefined('sf-menu-context').then(() => {
  SF.language.register('sf-menu-context', 'zh-Hans', {
    "close": "关闭",
    "back": "返回",
    "on": "开",
    "off": "关",
    "selected": "已选择 {count} 项"
  });
});

// 头像菜单包含当前账号、个人资料、通知、主题和退出操作；由页面处理用户的选择。
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="signed-in"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-avatar', 'sf-menu-context'].map((tag) => customElements.whenDefined(tag)));
  const anchor = root.querySelector('[data-user-anchor]');
  const menu = root.querySelector('sf-menu-context');
  const result = root.querySelector('[data-user-result]');
  const themes = {system: '跟随系统', light: '浅色', dark: '深色'};
  const preference = () => window.SF?.Loader?.themePreference ?? 'system';

  const render = () => {
    menu.entries = [
      {type: 'heading', text: '林悦 · lin.yue@example.com'},
      {id: 'profile', text: '个人资料', icon: 'person'},
      {id: 'notifications', text: '通知', icon: 'notifications', value: '3'},
      {id: 'theme', text: '主题', icon: 'contrast', value: themes[preference()], submenu: Object.entries(themes).map(([id, text]) => (
        {id: `theme:${id}`, text, kind: 'radio', checked: preference() === id}
      ))},
      {id: 'settings', text: '设置', icon: 'settings'},
      {type: 'separator'},
      {id: 'sign-out', text: '退出登录', icon: 'logout'},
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
    result.textContent = id === 'sign-out' ? '页面退出当前账号并显示“登录”。' : `所选项：${id.startsWith('theme:') ? themes[id.slice(6)] : menu.entries.find(entry => entry.id === id)?.text ?? id}。`;
  });
  window.addEventListener('sf-theme-change', render);
};

initialize();
