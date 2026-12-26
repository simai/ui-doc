document.querySelector('#many').addEventListener('click', () => {
  ['أُرسلت الرسالة', 'أُرسلت الرسالة', 'أُضيفت جهة الاتصال', 'رُفع الملف', 'حُفظ القالب']
    .forEach((title, index) => setTimeout(() => SF.notify({status: 'success', title}), index * 150));
});
