// 系列ごとに専用のフィールドから色を取得します。製品カラーを押すかカラーピッカーで色を選ぶと、その系列の棒が変わります。
document.addEventListener('input', (event) => {
  const key = event.target.closest?.('[data-series-control]')?.dataset.seriesControl;
  if (!key) return;
  for (const bar of document.querySelectorAll(`[data-series="${key}"]`)) {
    bar.style.background = event.detail?.value || '';
  }
});
