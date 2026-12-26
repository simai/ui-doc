// ハンドルはスクリプトが生成します。生成後に focus-visible クラスを付け、フォーカスリングを表示します。
const show = () => {
  const handle = document.querySelector('.sf-range-slider-handle');
  if (handle) handle.classList.add('focus-visible');
  else requestAnimationFrame(show);
};
show();
