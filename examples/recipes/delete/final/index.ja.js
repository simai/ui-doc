// 以下の内容をウィンドウで尋ねられること: 失われたものの影響、独立した決定の言葉、確認のために入力された名前。赤い答えは常に表示されます。早すぎに押すと、カーソルが入力欄に入り、理由を表示します。このウィンドウは、その形式のコピーを表示するので、聞き手はそれを参考に、文書を読みます。
const NAME = 'shop-example';

document.addEventListener('submit', (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement) || !form.matches('[data-final-form]')) return;
  event.preventDefault();
  const field = form.querySelector('sf-input[name="confirm"]');
  if (String(field.value ?? '').trim() !== NAME) {
    field.setAttribute('invalid', '');
    field.focus();
    docara.example.log('invalid', {typed: String(field.value ?? '')});
    return;
  }
  document.querySelector('sf-modal[modal-id="final-modal"]').close();
  document.querySelector('#final-result').textContent = `サイト ${NAME} 遠く.`;
  docara.example.log('deleted', {site: NAME});
});

document.addEventListener('input', (event) => {
  const field = event.target.closest?.('sf-input[name="confirm"]');
  if (field && String(field.value ?? '').trim() === NAME) field.removeAttribute('invalid');
});
