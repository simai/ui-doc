document.querySelectorAll('[data-pagination-demo]').forEach((demo) => {
  const result = demo.querySelector('[data-pagination-result]');
  demo.addEventListener('sf-pagination-change', (event) => {
    result.textContent = `已打开第 ${event.detail.current} 页。`;
  });
});
