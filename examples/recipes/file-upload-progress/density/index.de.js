(async () => {
  await customElements.whenDefined('sf-file-upload');
  document.querySelectorAll('[data-demo="density-upload"]').forEach((upload) => {
    upload.items = [
      {id: 'a', name: 'freigabe-herbstangebote.pdf', fileSize: '420 KB', state: 'process', progress: 30},
      {id: 'b', name: 'banner-1920x600.jpg', fileSize: '1,8 MB', state: 'process', progress: 70},
      {id: 'c', name: 'preise-november.xlsx', fileSize: '96 KB', state: 'done', progress: 100},
    ];
  });
})();
