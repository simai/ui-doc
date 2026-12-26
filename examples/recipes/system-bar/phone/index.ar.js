(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const admin = document.querySelector('#phone-admin');
  const site = document.querySelector('#phone-site');
  admin.items = [
    {id: 'disk', level: 'error', text: 'نسبة امتلاء القرص 98 %: سيتعذر حفظ ملفات المواقع وقواعد بياناتها.', source: 'الخادم', action: {label: 'تحرير مساحة', href: '#disk'}},
    {id: 'licence', level: 'warning', text: 'الترخيص SIMAI Pro ينتهي 30 نوفمبر.', action: {label: 'تجديد', href: '#licence'}, acknowledge: {label: 'مقروء'}},
  ];
  site.items = [{id: 'site', level: 'info', text: 'من 02:00 حتى 03:00 بتوقيت الرياض يجري تحديث الموقع؛ نستقبل الطلبات بعد 03:00.'}];
  [admin, site].forEach((bar) => bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault()));
})();
