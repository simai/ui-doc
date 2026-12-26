const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form']);
  const form = document.querySelector('#form-button');
  const saved = document.querySelector('#form-button-saved');

  // —  وجدت كل حقل الحق: value هو ما النموذج سوف ترسل.
  form.addEventListener('sf-form-submit', (event) => {
    saved.textContent = `تمّ الحفظ: ${JSON.stringify(event.detail.value)}`;
  });
  form.addEventListener('sf-form-invalid', (event) => {
    saved.textContent = `افحص الحقول المظللة: ${event.detail.fields.join(', ')}.`;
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
