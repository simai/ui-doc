// sf-button は自動で pressed を切り替えません。ページ側が sf-button-press を受けて値を切り替え、ボタンが新しい状態と aria-pressed を反映します。text-pressed があればラベルで状態を示します。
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
