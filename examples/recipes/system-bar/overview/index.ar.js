(async () => {
  const messages = {
    disk: {id: 'disk', level: 'error', text: 'نسبة امتلاء القرص 98 %: سيتعذر حفظ ملفات المواقع وقواعد بياناتها.', source: 'الخادم', time: '2026-11-14T08:58:00+03:00', action: {label: 'تحرير مساحة', href: '#disk'}},
    down: {id: 'down', level: 'error', text: 'shop.example.com متوقف عن الاستجابة منذ 12 دقائق.', source: 'الموقع shop.example.com', time: '2026-11-14T08:48:00+03:00', action: {label: 'فتح الموقع', href: '#site'}},
    licence: {id: 'licence', level: 'warning', text: 'الترخيص SIMAI Pro ينتهي 30 نوفمبر. تتوقف التحديثات بعد ذلك.', source: 'الترخيص', time: '2026-11-14T07:00:00+03:00', action: {label: 'تجديد', href: '#licence'}, acknowledge: {label: 'مقروء'}},
    trial: {id: 'trial', level: 'info', text: 'الفترة التجريبية: المتبقي 9 أيام.', source: 'الباقة', time: '2026-11-14T06:00:00+03:00', action: {label: 'اختيار باقة', href: '#tariff'}, acknowledge: {label: 'مقروء'}},
  };
  const sets = {
    one: [messages.licence],
    many: [messages.licence, messages.disk, messages.down, messages.trial],
    error: [messages.disk],
    none: [],
  };
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#bar-main');
  const seen = new Set();
  let current = 'many';
  const show = () => { bar.items = sets[current].filter((item) => !seen.has(item.id)); };
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => { seen.add(event.detail?.id); show(); });
  document.querySelector('#bar-state').addEventListener('sf-button-group-change', (event) => {
    current = event.detail?.value ?? current;
    seen.clear();
    show();
  });
  show();
})();
