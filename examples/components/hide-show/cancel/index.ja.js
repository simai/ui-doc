document.querySelectorAll('[data-hide-show-cancel-demo]').forEach((demo) => {
  const result = demo.querySelector('[data-hide-show-cancel-result]');

  demo.addEventListener('sf-hide-show:change', (event) => {
    if (!event.detail.hidden) return;
    event.preventDefault();
    result.textContent = '非表示にする前に変更を保存してください。';
  });
});
