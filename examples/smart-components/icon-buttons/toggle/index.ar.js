// لا يتم الضغط على sf-button-icon من تلقاء نفسه: تنقلب الصفحة على click ، ويرسم الزر state و aria-pressed الجديدين. يقول الزر مع label-pressed أن state في name بدلاً من ذلك.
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
