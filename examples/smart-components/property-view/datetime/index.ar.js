// لا يخزّن sf-view-properties أي بيانات. تؤدي هذه الصفحة دور المضيف.
// تعيد السجل أدناه ردًا على record.load وتقبل قيم التاريخ والوقت بصيغة ISO 8601 كما ترد.
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "promo-5",
  "collection": "shop.orders",
  "revision": 1,
  "label": "الجمعة البيضاء",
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
          "label": "مدة العرض",
          "columns": 2,
          "fields": [
            {
              "key": "starts",
              "label": "البداية",
              "propertyType": "datetime",
              "width": "half",
              "value": "2026-11-27T09:00:00+03:00"
            },
            {
              "key": "ends",
              "label": "النهاية",
              "propertyType": "datetime",
              "width": "half",
              "value": "2026-11-30T23:59:00+03:00"
            }
          ]
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-datetime');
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
