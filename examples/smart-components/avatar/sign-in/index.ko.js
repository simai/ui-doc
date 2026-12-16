// 로그인 전에는 같은 자리에 버튼 하나를 표시하고 로그인 후에는 아바타로 바꿉니다. 둘 다 크기 1/2이므로 머리글 높이는 유지됩니다.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="guest"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-button', 'sf-avatar'].map((tag) => customElements.whenDefined(tag)));
  const slot = root.querySelector('[data-user-slot]');
  const result = root.querySelector('[data-user-result]');

  const showGuest = () => {
    slot.innerHTML = '<sf-button size="1/2" appearance="outline" scheme="on-surface" text="로그인" data-user-sign-in></sf-button>';
    result.textContent = '게스트에게 표시되는 로그인 버튼.';
  };
  const showPerson = () => {
    slot.innerHTML = '<sf-avatar text="안벨" hue="auto" size="1/2" aria-label="안나 벨로바, 사용자 메뉴" data-user-avatar></sf-avatar>'
      + '<sf-button size="1/2" appearance="ghost" scheme="on-surface" text="로그아웃" data-user-sign-out></sf-button>';
    result.textContent = '기본.';
  };

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-user-sign-in]')) showPerson();
    else if (event.target.closest('[data-user-sign-out]')) showGuest();
  });
};

initialize();
