(async () => {
  await customElements.whenDefined('sf-progress-run');
  const run = (state) => document.querySelector(`[data-state="${state}"]`);
  run('queued').steps = [
    {id: 'dump', title: 'تصدير قاعدة البيانات', state: 'waiting'},
    {id: 'pack', title: 'ضغط الملفات', state: 'waiting'},
    {id: 'send', title: 'الإرسال إلى التخزين', state: 'waiting'},
  ];
  run('partial').counters = [
    {id: 'added', label: 'أُضيف', value: 9227},
    {id: 'updated', label: 'حُدّث', value: 2755},
    {id: 'errors', label: '{n} خطأ|{n} أخطاء|{n} أخطاء', value: 18, status: 'error'},
  ];
  run('partial').errors = [
    {where: 'صف 218', key: 'TV-55-QL', text: 'السعر مفقود'},
    {where: 'صف 1 042', key: 'HD-200', text: 'رمز الصنف مكرر'},
  ];
  run('failed').steps = [
    {id: 'dns', title: 'عنوان الموقع', state: 'done', duration: 1200},
    {id: 'files', title: 'ملفات الموقع', state: 'failed', text: 'لا توجد مساحة كافية على القرص'},
    {id: 'ssl', title: 'الشهادة', state: 'skipped'},
  ];
  run('done').steps = [
    {id: 'dump', title: 'تصدير قاعدة البيانات', state: 'done', duration: 8200},
    {id: 'pack', title: 'ضغط الملفات', state: 'done', duration: 61000},
    {id: 'send', title: 'الإرسال إلى التخزين', state: 'done', duration: 12400},
  ];
})();
