// ゲストには同じ場所にボタンを一つ表示します。サインインするとページがアバターに置き換えます。どちらもサイズは 1/2 なので、ヘッダーの高さは変わりません。
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="guest"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-button', 'sf-avatar'].map((tag) => customElements.whenDefined(tag)));
  const slot = root.querySelector('[data-user-slot]');
  const result = root.querySelector('[data-user-result]');

  const showGuest = () => {
    slot.innerHTML = '<sf-button size="1/2" appearance="outline" scheme="on-surface" text="ログイン" data-user-sign-in></sf-button>';
    result.textContent = 'ゲスト：ヘッダーに「ログイン».';
  };
  const showPerson = () => {
    slot.innerHTML = '<sf-avatar text="青" hue="auto" size="1/2" aria-label="青木 花のユーザーメニュー" data-user-avatar></sf-avatar>'
      + '<sf-button size="1/2" appearance="ghost" scheme="on-surface" text="ログアウト" data-user-sign-out></sf-button>';
    result.textContent = 'ログイン済み：ボタンの位置にアバターを表示。';
  };

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-user-sign-in]')) showPerson();
    else if (event.target.closest('[data-user-sign-out]')) showGuest();
  });
};

initialize();
