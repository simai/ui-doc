// sf-view-properties はデータを持っていません。このページがそのホストです。record.load に以下のレコードを渡し、ISO 8601 形式の日時を受け取ります。
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "promo-5",
  "collection": "shop.orders",
  "revision": 1,
  "label": "ブラックフライデー",
  "actions": [
    "record.edit"
  ],
  "sections": [
    {
      "key": "main",
      "label": "一般",
      "groups": [
        {
          "key": "main",
          "label": "株式期限",
          "columns": 2,
          "fields": [
            {
              "key": "starts",
              "label": "始まり",
              "propertyType": "datetime",
              "width": "half",
              "value": "2026-11-27T09:00:00+03:00"
            },
            {
              "key": "ends",
              "label": "結末",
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
