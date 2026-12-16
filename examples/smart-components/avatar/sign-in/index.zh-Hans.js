document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-avatar').then(() => {
  SF.language.register('sf-avatar', 'zh-Hans', {
    "aria-label": "头像",
    "status-online": "在线",
    "status-away": "离开",
    "status-offline": "离线"
  });
});

// 访客看到登录按钮。登录后在同一位置显示头像。两者尺寸均为 1/2，因此顶栏高度不变。
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="guest"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-button', 'sf-avatar'].map((tag) => customElements.whenDefined(tag)));
  const slot = root.querySelector('[data-user-slot]');
  const result = root.querySelector('[data-user-result]');

  const showGuest = () => {
    slot.innerHTML = '<sf-button size="1/2" appearance="outline" scheme="on-surface" text="登录" data-user-sign-in></sf-button>';
    result.textContent = '访客：顶栏显示“登录”。';
  };
  const showPerson = () => {
    slot.innerHTML = '<sf-avatar text="林" hue="auto" size="1/2" aria-label="林悦，用户菜单" data-user-avatar></sf-avatar>'
      + '<sf-button size="1/2" appearance="ghost" scheme="on-surface" text="退出登录" data-user-sign-out></sf-button>';
    result.textContent = '已登录：头像替代登录按钮。';
  };

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-user-sign-in]')) showPerson();
    else if (event.target.closest('[data-user-sign-out]')) showGuest();
  });
};

initialize();
