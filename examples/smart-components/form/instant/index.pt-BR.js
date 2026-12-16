const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  // Com apply="instant", cada alteração tem efeito imediato e dispara um evento por campo.
  document.querySelector('#form-block').addEventListener('sf-form-change', (event) => {
    console.log(`Campo ${event.detail.key}:`, event.detail.value);
  });
};

start();
