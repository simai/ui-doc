(async () => {
  await Promise.all(['sf-file-upload', 'sf-progress-run'].map((tag) => customElements.whenDefined(tag)));
  document.querySelector('#state-unknown').items = [{id: 'x', name: 'أرشيف-الصور.zip', fileSize: '84 ميغابايت', state: 'process'}];
  document.querySelector('#state-error').items = [
    {id: 'y', name: 'لافتة-1920x600.jpg', fileSize: '1,8 ميغابايت', state: 'error', progress: 62, errorMessage: 'انقطع الاتصال عند 62 %', retryText: 'إعادة المحاولة'},
    {id: 'z', name: 'قرار.pdf', fileSize: '420 كيلوبايت', state: 'done', progress: 100},
  ];
  const many = document.querySelector('#state-many');
  many.setAttribute('total', '48');
  many.setAttribute('value', '18');
  many.setAttribute('remaining', '24');
  const partial = document.querySelector('#state-partial');
  partial.setAttribute('total', '48');
  partial.setAttribute('value', '48');
  partial.setAttribute('run-state', 'partial');
  partial.setAttribute('result-text', 'اكتمل الرفع 46 من 48. تعذّر رفع ملفين.');
  partial.errors = [{text: 'IMG_2291.HEIC: هذا النوع من الملفات غير مسموح'}, {text: 'IMG_2307.jpg: انقطع الاتصال'}];
})();
