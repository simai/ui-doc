// لا يتم الضغط على sf-button من تلقاء نفسه: تنقلب الصفحة على sf-button-press ، ويرسم الزر state و aria-pressed الجديدين. زر مع text-pressed يقول state في التسمية بدلاً من ذلك.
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
