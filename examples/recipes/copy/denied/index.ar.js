// يحاكي المثال رفض المتصفح بمنع طرق النسخ الأساسية والبديلة لهذه الضغطة، كما في إطار لا يملك إذن الوصول إلى الحافظة.
const button = document.querySelector('sf-button-copy');
button.addEventListener('click', () => {
  const clipboard = navigator.clipboard;
  const writeText = clipboard?.writeText;
  const execCommand = document.execCommand;
  if (clipboard) clipboard.writeText = () => Promise.reject(new DOMException('Write permission denied.', 'NotAllowedError'));
  document.execCommand = () => false;
  setTimeout(() => {
    if (clipboard) delete clipboard.writeText;
    if (clipboard && clipboard.writeText !== writeText) clipboard.writeText = writeText;
    document.execCommand = execCommand;
  }, 1000);
}, true);

// يحدد الزر المفتاح ويعرض اختصار النسخ المناسب؛ وتعرض الصفحة محتوى الحافظة فقط.
button.addEventListener('sf-button-copy-copy-failed', (event) => {
  document.querySelector('[data-buffer]').textContent = `فارغة — رفض المتصفح الإذن (${event.detail.code})`;
});
