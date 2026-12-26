// تضع كل مطبعة اثنين من المغازل الطازجة في مكانها لمدة ثلاث ثوان: الافتراضي واحد ينتظر ثانية قبل أن يظهر، تأخير  —  "0" يظهر في وقت واحد.
document.querySelector('#spinner-delay-run')?.addEventListener('click', () => {
  document.querySelectorAll('#spinner-delay-places [data-place]').forEach((place) => {
    const spinner = document.createElement('sf-spinner');
    spinner.setAttribute('infinite', '');
    spinner.setAttribute('label-hidden', '');
    spinner.setAttribute('label', 'تحميل');
    if (place.dataset.place === '0') spinner.setAttribute('delay', '0');
    place.replaceChildren(spinner);
    setTimeout(() => spinner.remove(), 3000);
  });
});
