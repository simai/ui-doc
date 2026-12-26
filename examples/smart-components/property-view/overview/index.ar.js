// يقدّم التطبيق المحلي سجلًا واحدًا ويعيد المراجعة المحدّثة بعد الحفظ.
const record = {
  answer: 'applied',
  record: {
    record_id: 'record-demo-solution',
    collection: 'docs.demo_solutions',
    revision: 4,
    label: 'مدفوعات SIMAI رقم 178',
    sections: [
      {
        key: 'main',
        label: 'عام',
        rare: false,
        hidden: false,
        groups: [
          {
            key: 'main',
            label: 'البيانات الأساسية',
            columns: 2,
            fields: [
              { key: 'code', label: 'رمز الحلّ', propertyType: 'string', value: 'simai.payments', width: 'half', required: true },
              { key: 'title', label: 'الاسم', propertyType: 'string', value: 'مدفوعات SIMAI رقم 178', width: 'half', required: true },
              { key: 'section', label: 'القسم', propertyType: 'record', width: 'half',
                value: { value: 'record-demo-section', label: 'المدفوعات والفوترة', href: '/ar/sets/view/' } },
              { key: 'version', label: 'الإصدار', propertyType: 'string', value: '2.4.1', width: 'half' },
              { key: 'summary', label: 'الوصف', propertyType: 'text', width: 'full',
                value: 'تحصيل المدفوعات وردّ المبالغ ومطابقة الحسابات مع البنك.' },
            ],
          },
          {
            key: 'state',
            label: 'الحالة',
            columns: 2,
            fields: [
              { key: 'status', label: 'حالة المشروع', propertyType: 'choice', width: 'half', value: 'active',
                options: [
                  { value: 'active', label: 'قيد التطوير' },
                  { value: 'frozen', label: 'مجمّد' },
                  { value: 'archived', label: 'مؤرشف' },
                ] },
              { key: 'released', label: 'تاريخ الإصدار', propertyType: 'date', value: '2026-09-18', width: 'half' },
              { key: 'public', label: 'متاح للجميع', propertyType: 'boolean', value: true, width: 'half' },
              { key: 'owner', label: 'المسؤول', propertyType: 'string', value: 'قسم التكامل', width: 'half' },
            ],
          },
        ],
      },
    ],
  },
};

// يحتفظ المضيف بطرق العرض المسماة. يظلّ المعرّف ثابتًا عند تغيير الاسم وتحدّد shared نطاق المشاركة.
const profiles = [
  { id: 'default', label: 'قياسي', shared: true },
  { id: 'expert', label: 'متقدّم', shared: true },
  { id: 'mine', label: 'شخصي', shared: false },
];
let current = 'default';

const copy = (value) => JSON.parse(JSON.stringify(value));

// عند القراءة يعيد المضيف قائمة طرق العرض والطريقة المختارة.
const answer = () => {
  const next = copy(record);
  next.record.view = { ...(next.record.view ?? {}), profiles: copy(profiles), profile: current, editable: ['personal'] };
  return next;
};

const initializeSolutionPropertyView = async () => {
  await customElements.whenDefined('sf-view-properties');

  const panel = document.querySelector('#solution-property-view');
  if (!panel || panel.dataset.exampleReady === 'true') return;
  panel.dataset.exampleReady = 'true';

  // تُظهر البطاقة عناصر التحكّم التي يدعمها المضيف وفق الإمكانات المعلنة.
  panel.setHostPort({
    version: '1.7.0',
    capabilities: ['view-settings'],
    async raise(intent, payload) {
      if (intent === 'record.load') return answer();
      if (intent === 'group.save') {
        // يتحقّق المضيف الفعلي من القيم قبل حفظها. هنا نطبّق الحقول المعدّلة في القسم والمجموعة المحدّدين ونرفع رقم المراجعة لإنهاء التحرير.
        const group = record.record.sections
          .find((section) => section.key === payload?.section)?.groups
          .find((item) => item.key === payload?.group);
        for (const field of group?.fields ?? []) {
          if (payload?.values && field.key in payload.values) field.value = payload.values[field.key];
        }
        record.record.revision += 1;
        return answer();
      }
      if (intent === 'view.profile') {
        if (!profiles.some((profile) => profile.id === payload?.profile)) {
          return { answer: 'refused', reason: 'unknown-view' };
        }
        current = payload.profile;
        return answer();
      }
      if (intent === 'view.rename') {
        const found = profiles.find((profile) => profile.id === payload?.profile);
        if (!found) return { answer: 'refused', reason: 'unknown-view' };
        found.label = String(payload.label ?? found.label);
        return answer();
      }
      if (intent === 'view.delete') {
        const found = profiles.find((profile) => profile.id === payload?.profile);
        if (!found) return { answer: 'refused', reason: 'unknown-view' };
        // يجب الاحتفاظ بطريقة عرض مشتركة واحدة على الأقل لمن لم ينشئ طريقة عرض شخصية.
        if (found.shared && profiles.filter((profile) => profile.shared).length < 2) {
          return { answer: 'refused', reason: 'last-shared-view' };
        }
        profiles.splice(profiles.indexOf(found), 1);
        if (current === found.id) current = profiles[0]?.id ?? null;
        return answer();
      }
      return { answer: 'unavailable', reason: 'unknown-intent' };
    },
  });
};

initializeSolutionPropertyView();
