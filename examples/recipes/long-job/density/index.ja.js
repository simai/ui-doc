(async () => {
  await customElements.whenDefined('sf-progress-run');
  document.querySelectorAll('[data-demo="density-job"]').forEach((run) => {
    run.steps = [
      {id: 'read', title: 'ファイルの読み方', state: 'done', duration: 8200},
      {id: 'write', title: '商品記録', state: 'running'},
      {id: 'images', title: '絵画', state: 'waiting'},
    ];
  });
})();
