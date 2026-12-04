// フォームは、フィールドの名前でクリーンされたHTMLを送信します。フォーカスがフィールド全体を離れたときに変更が反映されます。
const initialize = async () => {
  await customElements.whenDefined('sf-input-rich');
  const form = document.querySelector('#rich-text-news');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  const body = form.querySelector('sf-input-rich[name="body"]');
  body.addEventListener('change', () => docara.example.log('change', {value: body.value}));
  // 例のフレームはフォームを送信しない可能性があるため、ボタンはフィールドを検証し、フォームが送信される内容をログに記録します。
  form.querySelector('[data-example-send]').addEventListener('click', () => {
    docara.example.log('FormData', Object.fromEntries(new FormData(form)));
  });
};

initialize();
