// تكتب اللغة العربية من اليمين إلى اليسار: اختيارها يحدد dir — "rtl" على <html> هذا الإطار ، ويبدأ الصف أدناه عند الحافة اليمنى. change يحمل الاتجاه في detail.dir قبل أي شيء يتغير.

const TEXT = {
  ru: 'يبدأ نص الصفحة عند حافة البداية المضمنة.',
  en: 'The page text starts at the start edge.',
  ar: 'يبدأ نص الصفحة من الحافة الأولى.',
};

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const picker = document.querySelector('#language-rtl');
  const text = document.querySelector('#language-rtl-text');
  if (!picker || !text || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.addEventListener('change', (event) => {
    text.textContent = TEXT[event.detail.value] ?? TEXT.en;
    text.lang = event.detail.value;
  });
};

initialize();
