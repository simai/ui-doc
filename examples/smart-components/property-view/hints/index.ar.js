// لا يخزّن sf-view-properties أي بيانات. تؤدي هذه الصفحة دور المضيف.
// تعيد السجل أدناه ردًا على record.load وتقبل القيم كما ترد.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "settings",
  "collection": "shop.orders",
  "revision": 1,
  "label": "إعدادات المتجر",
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
          "label": "إتمام الطلب",
          "columns": 2,
          "fields": [
            {
              "key": "min_total",
              "label": "الحد الأدنى لقيمة الطلب، بالريال السعودي",
              "propertyType": "number",
              "width": "half",
              "value": 500,
              "hint": "لا يمكن للمشتري إتمام الطلب إذا كانت قيمة السلة أقل من هذا الحد."
            },
            {
              "key": "reserve",
              "label": "مدة حجز المنتج بالساعات",
              "propertyType": "number",
              "width": "half",
              "value": 24,
              "hint": "مدة انتظار الدفع قبل إتاحة المنتج للبيع من جديد."
            }
          ]
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-hints');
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
    capabilities: [],
    async raise(intent, payload) {
      if (intent === 'record.load') return {answer: 'applied', record: copy(record)};
      if (intent === 'group.save' || intent === 'record.save') return take(payload?.values);
      return {answer: 'unavailable', reason: 'unknown-intent'};
    },
  });
};

initialize();
