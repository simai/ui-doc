document.querySelectorAll('[data-pagination-demo]').forEach((demo) => {
  const result = demo.querySelector('[data-pagination-result]');
  demo.addEventListener('sf-pagination-change', (event) => {
    result.textContent = `ページが開かれます ${event.detail.current}.`;
  });
});
