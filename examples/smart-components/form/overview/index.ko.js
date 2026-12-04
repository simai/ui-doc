const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-button');
  const saved = document.querySelector('#form-button-saved');

  // 저장 found every field right: value is what the form would send.
  form.addEventListener('sf-form-submit', (event) => {
    saved.textContent = `저장됨: ${JSON.stringify(event.detail.value)}`;
  });
  form.addEventListener('sf-form-invalid', (event) => {
    saved.textContent = `필드를 수정하세요.: ${event.detail.fields.join(', ')}.`;
  });
};

start();

// 예제 프레임에서는 폼 전송이 차단될 수 있어 버튼 클릭에서 브라우저의 submit을 대신 전달합니다. 실제 사이트에는 이 처리가 필요 없습니다.
document.addEventListener('click', (event) => {
  const button = event.target.closest?.('sf-form [type="submit"]');
  if (!button) return;
  event.preventDefault();
  button.form?.dispatchEvent(new Event('submit', {cancelable: true, bubbles: true}));
}, true);
