// 각 필드에서 제품 색 또는 사용자 지정 색을 고르면 해당 차트 계열의 막대가 바뀝니다.
document.addEventListener('input', (event) => {
  const key = event.target.closest?.('[data-series-control]')?.dataset.seriesControl;
  if (!key) return;
  for (const bar of document.querySelectorAll(`[data-series="${key}"]`)) {
    bar.style.background = event.detail?.value || '';
  }
});
