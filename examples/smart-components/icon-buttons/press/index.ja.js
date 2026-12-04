// 押すと送信される。送信ボタンは、通常の送信ボタンと同じようにフォームを送信します。
const initialize = async () => {
  await customElements.whenDefined('sf-button-icon');
  const form = document.querySelector('#icon-buttons-search');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  for (const button of document.querySelectorAll('sf-button-icon[data-action]')) {
    button.onClick(() => docara.example.log('click', button.getAttribute('aria-label')));
  }
  // 例のフレームは allow-forms のないサンドボックスなので submit は発生しません。ここでは送信ボタンを押すとフォームが送るはずの内容を表示します。実際のページでは submit を監視します。
  form.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    docara.example.log('submit', `${form.getAttribute('action')}, q=${form.querySelector('sf-input').value}`);
  });
};

initialize();
