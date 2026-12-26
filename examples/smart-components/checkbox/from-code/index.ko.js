const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  const form = document.querySelector('#checkbox-from-code-form');
  const submit = document.querySelector('#checkbox-from-code-submit');
  if (form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';

  // 사용자가 체크하면 change가 발생해 버튼 상태가 바뀝니다.
  const terms = await SF.createAsync('checkbox', {
    name: 'terms',
    value: 'accepted',
    label: '약관에 동의합니다',
    onChange: (event) => submit.toggleAttribute('disabled', !event.target.checked),
  });
  form.prepend(terms);
  await terms.whenRendered();

  // setChecked()는 change를 보내지 않으므로 페이지가 버튼 상태를 갱신합니다.
  document.querySelector('#checkbox-from-code-reset').addEventListener('click', () => {
    terms.setChecked(false);
    submit.toggleAttribute('disabled', true);
  });
};

start();
