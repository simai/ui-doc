(async () => {
  await customElements.whenDefined('sf-file-upload');
  document.querySelectorAll('[data-demo="density-upload"]').forEach((upload) => {
    upload.items = [
      {id: 'a', name: 'orden-sobre-rebajas.pdf', fileSize: '420 kB', state: 'process', progress: 30},
      {id: 'b', name: 'banner-1920x600.jpg', fileSize: '1,8 MB', state: 'process', progress: 70},
      {id: 'c', name: 'precios-noviembre.xlsx', fileSize: '96 kB', state: 'done', progress: 100},
    ];
  });
})();
