// لا يخزّن sf-view-properties أي بيانات. تؤدي هذه الصفحة دور المضيف.
// تعيد السجل أدناه ردًا على record.load وتُرجع القيم المرجعية على دفعات عبر field.options.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "store-3",
  "collection": "shop.orders",
  "revision": 1,
  "label": "مستودع «الشرق»",
  "actions": [
    "record.edit"
  ],
  "sections": [
    {
      "key": "main",
      "label": "عام",
      "groups": [
        {
          "key": "main",
          "label": "المستودع",
          "columns": 2,
          "fields": [
            {
              "key": "kind",
              "label": "نوع المستودع",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "own",
                "label": "تابع للمتجر"
              },
              "options": [
                {
                  "value": "own",
                  "label": "تابع للمتجر"
                },
                {
                  "value": "partner",
                  "label": "تابع لشريك"
                },
                {
                  "value": "pickup",
                  "label": "نقطة استلام"
                }
              ]
            },
            {
              "key": "region",
              "label": "المنطقة",
              "propertyType": "lookup",
              "width": "half",
              "value": {
                "value": "r3",
                "label": "تتارستان"
              },
              "source": "regions"
            },
            {
              "key": "tags",
              "label": "محتويات المستودع",
              "propertyType": "lookup",
              "width": "full",
              "value": [
                {
                  "value": "kitchen",
                  "label": "مستلزمات المطبخ"
                },
                {
                  "value": "garden",
                  "label": "مستلزمات الحديقة"
                }
              ],
              "multiple": true,
              "options": [
                {
                  "value": "kitchen",
                  "label": "مستلزمات المطبخ"
                },
                {
                  "value": "garden",
                  "label": "مستلزمات الحديقة"
                },
                {
                  "value": "textile",
                  "label": "المنسوجات"
                },
                {
                  "value": "tools",
                  "label": "الأدوات"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};
const regions = ["موسكو", "سانت بطرسبرغ", "تتارستان", "مقاطعة سفيردلوفسك", "مقاطعة نوفوسيبيرسك", "إقليم كراسنودار", "مقاطعة نيجني نوفغورود", "مقاطعة سامارا", "مقاطعة روستوف", "باشكورتوستان", "إقليم بيرم", "مقاطعة فورونيج"].map((label, index) => ({value: `r${index + 1}`, label}));

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-lookup');
  if (!view || view.dataset.exampleReady === 'true') return;
  view.dataset.exampleReady = 'true';
  const take = (values = {}) => {
    for (const section of record.sections) for (const group of section.groups) for (const field of group.fields) {
      if (field.key in values) field.value = values[field.key];
    }
    record.revision += 1;
    return {answer: 'applied', record: copy(record)};
  };
  view.setHostPort({
    version: '1.14.0',
    capabilities: ["field-options"],
    async raise(intent, payload) {
      if (intent === 'record.load') return {answer: 'applied', record: copy(record)};
      if (intent === 'field.options') {
        const found = regions.filter((item) => item.label.toLowerCase().includes(String(payload?.search ?? '').toLowerCase()));
        const start = Number(payload?.cursor ?? 0);
        const items = found.slice(start, start + 5);
        const next = start + 5 < found.length ? String(start + 5) : null;
        return {answer: 'applied', options_page: {items, next_cursor: next, total: found.length}};
      }
      if (intent === 'group.save' || intent === 'record.save') return take(payload?.values);
      return {answer: 'unavailable', reason: 'unknown-intent'};
    },
  });
};

initialize();
