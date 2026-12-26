// アバターから本人用のメニューが開きます。ログイン中のユーザー、プロフィール、通知、テーマの順に並び、サインアウトは他の項目と分けて最後に配置します。
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="signed-in"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-avatar', 'sf-menu-context'].map((tag) => customElements.whenDefined(tag)));
  const anchor = root.querySelector('[data-user-anchor]');
  const menu = root.querySelector('sf-menu-context');
  const result = root.querySelector('[data-user-result]');
  const themes = {system: 'システム設定に合わせる', light: 'ライト', dark: 'ダーク'};
  const actions = {profile: 'プロフィール', notifications: '通知', settings: '設定'};
  const preference = () => window.SF?.Loader?.themePreference ?? 'system';

  const render = () => {
    menu.entries = [
      {type: 'heading', text: '青木 花 · anna@example.com'},
      {id: 'profile', text: actions.profile, icon: 'person'},
      {id: 'notifications', text: actions.notifications, icon: 'notifications', value: '3'},
      {id: 'theme', text: 'テーマ', icon: 'contrast', value: themes[preference()], submenu: Object.entries(themes).map(([id, text]) => (
        {id: `theme:${id}`, text, kind: 'radio', checked: preference() === id}
      ))},
      {id: 'settings', text: actions.settings, icon: 'settings'},
      {type: 'separator'},
      {id: 'sign-out', text: 'ログアウト', icon: 'logout'},
    ];
  };

  render();
  anchor.addEventListener('click', () => menu.toggleFor(anchor, {align: 'start'}));
  anchor.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); menu.toggleFor(anchor); }
  });
  menu.addEventListener('sf-menu-context-select', (event) => {
    const {id} = event.detail;
    if (id.startsWith('theme:')) {
      const theme = id.slice(6);
      SF.Loader?.setTheme(theme);
      result.textContent = `テーマを「${themes[theme]}」に変更しました。`;
    } else if (id === 'sign-out') {
      result.textContent = 'ログアウトすると、ゲスト表示とログインボタンに切り替わります。';
    } else if (actions[id]) {
      result.textContent = `「${actions[id]}」を選択しました。`;
    }
  });
  window.addEventListener('sf-theme-change', render);
};

initialize();
