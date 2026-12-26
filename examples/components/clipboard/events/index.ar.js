const result = document.querySelector('#clipboard-events-result');

// يبلّغ الزرّ عن النتيجة وتحدّد الصفحة كيفية التعامل معها.
document.addEventListener('sf:copy-success', (event) => {
  result.textContent = `نُسخ النصّ: ${event.detail.text}`;
});
document.addEventListener('sf:copy-error', (event) => {
  result.textContent = `تعذّر النسخ. رمز الخطأ: ${event.detail.code}`;
});
