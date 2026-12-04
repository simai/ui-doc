document.querySelectorAll('[data-pagination-demo]').forEach((demo) => {
  const result = demo.querySelector('[data-pagination-result]');
  demo.addEventListener('sf-pagination-change', (event) => {
    result.textContent = `새 페이지가 열렸습니다. ${event.detail.current}.`;
  });
});
