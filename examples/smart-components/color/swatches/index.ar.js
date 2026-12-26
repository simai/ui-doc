// تأخذ كل سلسلة لونها من حقلها الخاص: لون المنتج مضغوط ، أو لون من المنتقى ، يعيد طلاء أشرطة تلك السلسلة.
document.addEventListener('input', (event) => {
  const key = event.target.closest?.('[data-series-control]')?.dataset.seriesControl;
  if (!key) return;
  for (const bar of document.querySelectorAll(`[data-series="${key}"]`)) {
    bar.style.background = event.detail?.value || '';
  }
});
