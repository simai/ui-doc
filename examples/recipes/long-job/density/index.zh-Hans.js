(async () => {
  await customElements.whenDefined('sf-progress-run');
  document.querySelectorAll('[data-demo="density-job"]').forEach((run) => {
    run.steps = [
      {id: 'read', title: '读取文件', state: 'done', duration: 8200},
      {id: 'write', title: '写入商品', state: 'running'},
      {id: 'images', title: '图片', state: 'waiting'},
    ];
  });
})();
