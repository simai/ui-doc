const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-survey');
  // النموذج معلق ؛ المضيف يحدد النتيجة عند تسليم الإجابة.
  form.addEventListener('sf-form-answer', (event) => {
    setTimeout(() => {
      form.setAttribute('state', event.detail.accepted ? 'accepted' : 'declined');
    }, 800);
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
