// 每次点击都会创建两个持续三秒的加载指示器。默认指示器延迟一秒显示，delay="0" 的立即显示。
document.querySelector('#spinner-delay-run')?.addEventListener('click', () => {
  document.querySelectorAll('#spinner-delay-places [data-place]').forEach((place) => {
    const spinner = document.createElement('sf-spinner');
    spinner.setAttribute('infinite', '');
    spinner.setAttribute('label-hidden', '');
    spinner.setAttribute('label', '正在加载');
    if (place.dataset.place === '0') spinner.setAttribute('delay', '0');
    place.replaceChildren(spinner);
    setTimeout(() => spinner.remove(), 3000);
  });
});
