// sf-button-icon은 pressed를 스스로 바꾸지 않습니다. 페이지가 click에서 값을 바꾸면 버튼이 새 상태와 aria-pressed를 반영합니다. label-pressed가 있으면 접근 가능한 이름으로 상태를 알립니다.
const initialize = async () => {
  await customElements.whenDefined('sf-button-icon');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  for (const button of document.querySelectorAll('sf-button-icon[pressed]')) {
    button.onClick(() => {
      button.pressed = !button.pressed;
      const name = button.pressed && button.hasAttribute('label-pressed') ? button.getAttribute('label-pressed') : button.getAttribute('aria-label');
      docara.example.log('click', `${name} → pressed: ${button.pressed}`);
    });
  }
};

initialize();
