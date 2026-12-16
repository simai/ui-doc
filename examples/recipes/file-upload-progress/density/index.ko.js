(async () => {
  await customElements.whenDefined('sf-file-upload');
  document.querySelectorAll('[data-demo="density-upload"]').forEach((upload) => {
    upload.items = [
      {id: 'a', name: '할인행사-공지.pdf', fileSize: '420 KB', state: 'process', progress: 30},
      {id: 'b', name: '배너-1920x600.jpg', fileSize: '1,8 MB', state: 'process', progress: 70},
      {id: 'c', name: '11월-가격표.xlsx', fileSize: '96 KB', state: 'done', progress: 100},
    ];
  });
})();
