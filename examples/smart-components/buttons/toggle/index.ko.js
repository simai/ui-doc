// sf-button은 pressed를 스스로 변경하지 않습니다. 페이지가 sf-button-press에서 값을 바꾸면 버튼이 새 상태와 aria-pressed를 반영합니다. text-pressed가 있으면 버튼 레이블에 상태를 표시합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  for (const button of document.querySelectorAll('sf-button[pressed]')) {
    button.addEventListener('sf-button-press', () => {
      button.pressed = !button.pressed;
      const label = button.pressed && button.hasAttribute('text-pressed') ? button.getAttribute('text-pressed') : button.getAttribute('text');
      docara.example.log('sf-button-press', `${label} → pressed: ${button.pressed}`);
    });
  }
};

initialize();
