(async () => {
  // تُحمَّل المكوّنات المخفية عند إظهارها؛ مرّر البيانات إليها بعد ذلك.
  await customElements.whenDefined('sf-button');
  const fill = {
    bar: async () => {
      await customElements.whenDefined('sf-alert-bar');
      const bar = document.querySelector('#msg-bar');
      bar.items = [{id: 'disk', level: 'error', text: 'نسبة امتلاء القرص 98 %: سيتعذر حفظ ملفات المواقع وقواعد بياناتها.', source: 'الخادم', action: {label: 'تحرير مساحة', href: '#disk'}}];
    },
    centre: async () => {
      await customElements.whenDefined('sf-list');
      document.querySelector('#msg-centre').items = [
        {id: 'n1', icon: 'cloud_done', text: 'النسخة الاحتياطية shop.example.com جاهزة', supporting: 'الخادم · 03:10'},
        {id: 'n2', icon: 'person_add', text: 'أُضيفت ليلى منصور إلى المحررين', supporting: 'المستخدمون · 10:42'},
        {id: 'n3', icon: 'warning', text: 'الشهادة demo.example.com تنتهي صلاحيته بعد 6 أيام', supporting: 'المواقع · 11:05'},
        {id: 'n4', icon: 'shopping_cart', text: 'طلب جديد № 48 215 على 12٬400 ر.س.', supporting: 'المتجر · 12:30'},
      ];
    },
  };
  // ينقل sf-button سمات data إلى عنصر الزر الفعلي؛ اقرأ الموضع من ذلك العنصر.
  const what = document.querySelector('#what');
  const choose = (place) => {
    what.querySelectorAll('sf-button').forEach((host) => host.toggleAttribute('pressed', host.querySelector('button')?.dataset.place === place));
    document.querySelectorAll('[data-for]').forEach((part) => { part.hidden = part.dataset.for !== place; });
    fill[place]?.();
  };
  what.addEventListener('click', (event) => {
    const place = event.target.closest('button[data-place]')?.dataset.place;
    if (place) choose(place);
  });

  document.querySelector('#msg-bar').addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());

  document.querySelector('#msg-save').addEventListener('click', () => {
    SF.notify({status: 'success', title: 'تم حفظ السجل', text: '«نُشر عرض «تخفيضات الخريف» في الموقع.', action: {label: 'إلغاء', onSelect: () => {}}});
  });
  document.querySelector('#msg-offline').addEventListener('click', () => {
    SF.notify({status: 'error', title: 'تعذّر الحفظ بسبب انقطاع الاتصال', text: 'بقيت التغييرات في النموذج.', duration: 0, action: {label: 'إعادة المحاولة', onSelect: () => {}}});
  });
  document.querySelector('[data-for="form"] sf-alert').addEventListener('sf-alert-action', () => {
    document.querySelector('#msg-slug input')?.focus();
  });
})();
