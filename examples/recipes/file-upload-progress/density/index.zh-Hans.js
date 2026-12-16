(async () => {
  await customElements.whenDefined('sf-file-upload');
  document.querySelectorAll('[data-demo="density-upload"]').forEach((upload) => {
    upload.items = [
      {id: 'a', name: '促销通知.pdf', fileSize: '420 KB', state: 'process', progress: 30},
      {id: 'b', name: '横幅-1920x600.jpg', fileSize: '1.8 MB', state: 'process', progress: 70},
      {id: 'c', name: '11月价格.xlsx', fileSize: '96 KB', state: 'done', progress: 100},
    ];
  });
})();
