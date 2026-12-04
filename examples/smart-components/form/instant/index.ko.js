const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  // apply="instant"는 필드마다 확정된 변경을 이벤트 하나로 즉시 적용합니다.
  document.querySelector('#form-block').addEventListener('sf-form-change', (event) => {
    console.log(`필드 ${event.detail.key}:`, event.detail.value);
  });
};

start();
