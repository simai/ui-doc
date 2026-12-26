(async () => {
  const disk = {id: 'disk', level: 'error', text: 'نسبة امتلاء القرص 98 %: سيتعذر حفظ ملفات المواقع وقواعد بياناتها.', source: 'الخادم', action: {label: 'تحرير مساحة', href: '#disk'}};
  const licence = {id: 'licence', level: 'warning', text: 'الترخيص SIMAI Pro ينتهي 30 نوفمبر.', source: 'الترخيص', action: {label: 'تجديد', href: '#licence'}, acknowledge: {label: 'مقروء'}};
  const trial = {id: 'trial', level: 'info', text: 'الفترة التجريبية: المتبقي 9 أيام.', source: 'الباقة', acknowledge: {label: 'مقروء'}};
  const site = {id: 'site', level: 'info', text: 'من 02:00 حتى 03:00 بتوقيت الرياض يجري تحديث الموقع؛ نستقبل الطلبات بعد 03:00.'};
  await customElements.whenDefined('sf-alert-bar');
  const put = (id, items) => {
    const bar = document.querySelector(id);
    bar.items = items;
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  };
  put('#st-error', [disk]);
  put('#st-warning', [licence]);
  put('#st-many', [disk, licence, trial]);
  put('#st-site', [site]);
})();
