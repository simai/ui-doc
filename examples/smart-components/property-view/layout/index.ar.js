// تعرض هذه الصفحة مثالًا لتنظيم طريقة العرض، وتتولى بنفسها دور المضيف.
//
// تطبّق البطاقة طبقتين على السجل المحفوظ: طبقة مشتركة
// لا يملك المستخدم صلاحية تعديلها (يوضّح المضيف السبب)، وطبقة شخصية
// يعدّلها «تنظيم طريقة العرض». يُحفظ كل تغيير فورًا عبر view.save مع
// رقم مراجعة الطبقة. يحذف «إعادة ضبط» الطبقة الشخصية عبر view.reset
// فتُظهر البطاقة ما تحتها.
const base = {
  record_id: 'record-demo-contract',
  collection: 'docs.demo_contracts',
  revision: 7,
  label: 'عقد التوريد رقم 41/2026',
  sections: [
    {
      key: 'main',
      label: 'العقد',
      icon: 'description',
      groups: [
        {
          key: 'terms',
          label: 'الشروط',
          columns: 2,
          fields: [
            { key: 'number', label: 'الرقم', propertyType: 'string', value: '41/2026', width: 'half' },
            { key: 'signed', label: 'موقّع', propertyType: 'date', value: '2026-10-02', width: 'half' },
            { key: 'amount', label: 'المبلغ بالريال السعودي', propertyType: 'string', value: '1 280 000', width: 'half' },
            { key: 'payment', label: 'الدفع', propertyType: 'string', value: 'دفعة مقدّمة بنسبة 50٪ والباقي خلال 10 أيام', width: 'half' },
            { key: 'subject', label: 'موضوع العقد', propertyType: 'text', value: 'توريد 250 مطحنة قهوة من طراز KM-200 على دفعات من 50 وحدة.', width: 'full' },
          ],
        },
        {
          key: 'parties',
          label: 'الأطراف',
          columns: 2,
          fields: [
            { key: 'buyer', label: 'المشتري', propertyType: 'string', value: 'شركة «الصباح» ذات المسؤولية المحدودة', width: 'half' },
            { key: 'seller', label: 'المورّد', propertyType: 'string', value: 'شركة «مستودع الشمال» ذات المسؤولية المحدودة', width: 'half' },
            { key: 'manager', label: 'المدير', propertyType: 'string', value: 'إيرينا كوتوفا', width: 'half' },
            { key: 'lawyer', label: 'المستشار القانوني', propertyType: 'string', value: 'بافل يرشوف', width: 'half' },
          ],
        },
      ],
    },
    {
      key: 'delivery',
      label: 'التوريد',
      icon: 'local_shipping',
      groups: [
        {
          key: 'shipping',
          label: 'التسليم',
          columns: 2,
          fields: [
            { key: 'address', label: 'عنوان المستودع', propertyType: 'string', value: 'موسكو، شارع سكلادوتشنايا، رقم 3', width: 'full' },
            { key: 'first', label: 'الدفعة الأولى', propertyType: 'date', value: '2026-11-20', width: 'half' },
            { key: 'last', label: 'الدفعة الأخيرة', propertyType: 'date', value: '2027-02-20', width: 'half' },
          ],
        },
      ],
    },
  ],
};

const copy = (value) => JSON.parse(JSON.stringify(value));
const empty = () => ({ schema_version: 1, sections: {}, groups: {}, fields: {} });

// يُرتّب السجل المحفوظ وفق الطبقات بدءًا من الأدنى: المواضع
// والترتيب والأسماء والعروض والحقول المخفية. يرسل المكوّن طبقة
// ويعرض ردّ المضيف، لذا يعيد المضيف تطبيق طبقاته
// عند كل قراءة. وإذا أخرجت طبقة حقلًا من جميع المناطق (group: null)، يظهر في
// قسم «الحقول التي لم تُوضع في أي منطقة».
const resolve = (base, stack) => {
  const record = copy(base);
  const layer = { sections: {}, groups: {}, fields: {} };
  for (const one of stack) {
    for (const bucket of ['sections', 'groups', 'fields']) {
      for (const [key, entry] of Object.entries(one?.[bucket] ?? {})) layer[bucket][key] = { ...(layer[bucket][key] ?? {}), ...entry };
    }
  }
  const order = (bucket) => (a, b) => (layer[bucket][a.key]?.order ?? 1e6) - (layer[bucket][b.key]?.order ?? 1e6);
  const look = (entry, names) => Object.fromEntries(names.filter((name) => name in entry).map((name) => [name, entry[name]]));
  for (const [key, entry] of Object.entries(layer.sections)) {
    if (!record.sections.some((section) => section.key === key) && entry.label) record.sections.push({ key, label: entry.label, groups: [] });
  }
  const groups = record.sections.flatMap((section) => section.groups.map((group) => ({ group, section: section.key })));
  for (const [key, entry] of Object.entries(layer.groups)) {
    if (!groups.some((one) => one.group.key === key) && entry.label) groups.push({ group: { key, label: entry.label, columns: entry.columns ?? 1, fields: [] }, section: entry.section });
  }
  const fields = groups.flatMap(({ group }) => group.fields.map((field) => ({ field, group: group.key })));
  for (const section of record.sections) {
    Object.assign(section, look(layer.sections[section.key] ?? {}, ['label', 'icon', 'hidden']));
    section.groups = [];
  }
  for (const one of groups) {
    one.group.fields = [];
    Object.assign(one.group, look(layer.groups[one.group.key] ?? {}, ['label', 'hidden', 'columns']));
    const home = layer.groups[one.group.key]?.section ?? one.section;
    (record.sections.find((section) => section.key === home) ?? record.sections[0]).groups.push(one.group);
  }
  record.unplaced = [];
  for (const one of fields) {
    const entry = layer.fields[one.field.key] ?? {};
    Object.assign(one.field, look(entry, ['width', 'label', 'hint', 'variant', 'hidden']));
    const home = 'group' in entry ? entry.group : one.group;
    if (home === null) record.unplaced.push(one.field);
    else groups.find(({ group }) => group.key === home)?.group.fields.push(one.field);
  }
  record.sections.sort(order('sections'));
  for (const section of record.sections) {
    section.groups.sort(order('groups'));
    for (const group of section.groups) group.fields.sort(order('fields'));
  }
  record.unplaced.sort(order('fields'));
  return record;
};

// الطبقة المشتركة تخص القسم، وتخفي حقل المستشار القانوني عن الجميع.
const layers = {
  shared: { revision: 3, view: { ...empty(), fields: { lawyer: { hidden: true } } } },
  personal: { revision: 1, view: empty() },
};

const answer = () => {
  const record = resolve(base, [layers.shared.view, layers.personal.view]);
  record.view = {
    layers: copy(layers),
    editable: ['personal'],
    denied: { shared: 'يتولى مسؤول القسم تغيير طريقة العرض المشتركة.' },
  };
  return { answer: 'applied', record };
};

const initializeContractLayout = async () => {
  await customElements.whenDefined('sf-view-properties');
  const panel = document.querySelector('#contract-layout-property-view');
  if (!panel || panel.dataset.exampleReady === 'true') return;
  panel.dataset.exampleReady = 'true';

  panel.setHostPort({
    version: '1.7.0',
    capabilities: ['view-settings'],
    async raise(intent, payload) {
      if (intent.startsWith('view.')) docara.example.log(intent, payload);
      if (intent === 'record.load') return answer();
      if (intent === 'view.save') {
        const kind = payload?.target?.kind;
        const stored = layers[kind];
        if (kind !== 'personal') return { answer: 'refused', message: 'يتولى مسؤول القسم تغيير طريقة العرض المشتركة.' };
        // تتعارض الكتابة إلى مراجعة قديمة مع التغيير الذي أجراه شخص آخر
        // على الطبقة. يعيد المكوّن قراءة البطاقة ويبلّغ عن التعارض.
        if (payload.target.revision !== stored.revision) return { answer: 'conflict', revision: stored.revision, view: copy(stored.view) };
        stored.view = copy(payload.view);
        stored.revision += 1;
        return { answer: 'applied', revision: stored.revision };
      }
      if (intent === 'view.reset') {
        layers.personal = { revision: layers.personal.revision + 1, view: empty() };
        return { answer: 'applied', revision: layers.personal.revision };
      }
      return { answer: 'unavailable', reason: 'unknown-intent' };
    },
  });
};

initializeContractLayout();
