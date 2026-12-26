// 组件脚本会创建滑块；创建后添加 focus-visible 类即可显示焦点环。
const show = () => {
  const handle = document.querySelector('.sf-range-slider-handle');
  if (handle) handle.classList.add('focus-visible');
  else requestAnimationFrame(show);
};
show();
