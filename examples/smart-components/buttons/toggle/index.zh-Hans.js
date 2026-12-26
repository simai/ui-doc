// sf-button 不会自行切换 pressed。页面在 sf-button-press 事件中修改该值，按钮随之更新外观和 aria-pressed。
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
