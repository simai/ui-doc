document.querySelectorAll('[data-hide-show-cancel-demo]').forEach((demo) => {
  const result = demo.querySelector('[data-hide-show-cancel-result]');

  demo.addEventListener('sf-hide-show:change', (event) => {
    if (!event.detail.hidden) return;
    event.preventDefault();
    result.textContent = '숨기기가 취소되었습니다. 변경 사항을 먼저 저장하세요.';
  });
});
