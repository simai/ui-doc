(async () => {
  await customElements.whenDefined('sf-file-upload');
  document.querySelectorAll('[data-demo="density-upload"]').forEach((upload) => {
    upload.items = [
      {id: 'a', name: 'قرار-التخفيضات.pdf', fileSize: '420 كيلوبايت', state: 'process', progress: 30},
      {id: 'b', name: 'لافتة-1920x600.jpg', fileSize: '1,8 ميغابايت', state: 'process', progress: 70},
      {id: 'c', name: 'أسعار-نوفمبر.xlsx', fileSize: '96 كيلوبايت', state: 'done', progress: 100},
    ];
  });
})();
