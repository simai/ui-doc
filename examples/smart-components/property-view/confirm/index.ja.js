// sf-view-properties はデータを持っていません。このページがそのホストです。これは record.load に record 以下を渡し、他のレコードに影響する保存を確認を要求します。
const copy = (value) => JSON.parse(JSON.stringify(value));
const record = {
  "record_id": "product-17",
  "collection": "shop.products",
  "revision": 1,
  "label": "茶道「北」",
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
          "label": "商品",
          "columns": 2,
          "fields": [
            {
              "key": "title",
              "label": "名前",
              "propertyType": "string",
              "width": "half",
              "value": "茶道「北」"
            },
            {
              "key": "type",
              "label": "商品の種類",
              "propertyType": "choice",
              "width": "half",
              "value": "kettle",
              "options": [
                {
                  "value": "kettle",
                  "label": "チャイニー"
                },
                {
                  "value": "pan",
                  "label": "カストリュー"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};

const initialize = async () => {
  await customElements.whenDefined('sf-view-properties');
  const view = document.querySelector('#property-view-confirm');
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
      if (intent === 'group.save' && payload?.confirm !== 'type-digest-1') {
        return {answer: 'refused', reason: 'confirm_required', confirm: {summary: '商品の種類も変更されます。 12 この商品の選択肢', digest: 'type-digest-1'}};
      }
      if (intent === 'group.save' || intent === 'record.save') return take(payload?.values);
      return {answer: 'unavailable', reason: 'unknown-intent'};
    },
  });
};

initialize();
