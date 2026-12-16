(async () => {
  await customElements.whenDefined('sf-progress-run');
  document.querySelectorAll('[data-demo="density-job"]').forEach((run) => {
    run.steps = [
      {id: 'read', title: '파일 읽는 중', state: 'done', duration: 8200},
      {id: 'write', title: '상품 저장 중', state: 'running'},
      {id: 'images', title: '이미지', state: 'waiting'},
    ];
  });
})();
