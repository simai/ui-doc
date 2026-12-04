(async () => {
  await customElements.whenDefined('sf-progress-run');
  document.querySelectorAll('[data-demo="density-job"]').forEach((run) => {
    run.steps = [
      {id: 'read', title: 'قراءة الملف', state: 'done', duration: 8200},
      {id: 'write', title: 'حفظ المنتجات', state: 'running'},
      {id: 'images', title: 'الصور', state: 'waiting'},
    ];
  });
})();
