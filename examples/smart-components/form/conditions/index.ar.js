const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  // حقل لا يتم إرسال إخفاء شروطه.
  document.querySelector('#form-delivery').addEventListener('sf-form-submit', (event) => {
    console.log('إرسال:', event.detail.value);
  });
};

start();

// فقط لهذا المثال: قد لا يرسل إطار التوثيق النماذج ، ثم لا يبلغ المتصفح حتى عن submit. الضغط على زر submit يسلم النموذج submit ، كما يفعل المتصفح على الموقع. الموقع لا يحتاج إلى هذا الجزء.
document.addEventListener('click', (event) => {
  const button = event.target.closest?.('sf-form [type="submit"]');
  if (!button) return;
  event.preventDefault();
  button.form?.dispatchEvent(new Event('submit', {cancelable: true, bubbles: true}));
}, true);
